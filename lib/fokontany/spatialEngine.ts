import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  where,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

export interface GeoCoordinate {
  lat: number;
  lng: number;
}

export interface FokontanyNode {
  nodeId: string;
  communeCode: string;
  supervisorId: string;
  geofencePolygon: GeoCoordinate[];
  activeHouseholdsCount: number;
  lastSyncedTimestamp: string;
}

export interface HouseholdQrMetadata {
  householdId: string;
  fokontanyNodeId: string;
  communeCode: string;
  qrIdentifier: string;
  registeredAt: string;
  updatedAt: string;
}

export interface HouseholdQrLookupResult {
  householdId: string;
  fokontanyNodeId: string;
  communeCode: string;
  qrMetadata: HouseholdQrMetadata;
}

const nodesCollection = "fokontanyNodes";
const householdsCollection = "households";

function requireFirestore() {
  if (!db) throw new Error("Firebase Firestore is not configured.");
  return db;
}

function isValidCoordinate(point: GeoCoordinate): boolean {
  return Number.isFinite(point.lat) && Number.isFinite(point.lng)
    && point.lat >= -90 && point.lat <= 90
    && point.lng >= -180 && point.lng <= 180;
}

function pointOnSegment(point: GeoCoordinate, start: GeoCoordinate, end: GeoCoordinate): boolean {
  const cross = (point.lng - start.lng) * (end.lat - start.lat)
    - (point.lat - start.lat) * (end.lng - start.lng);
  if (Math.abs(cross) > Number.EPSILON * 16) return false;
  const dot = (point.lng - start.lng) * (end.lng - start.lng)
    + (point.lat - start.lat) * (end.lat - start.lat);
  if (dot < 0) return false;
  const lengthSquared = (end.lng - start.lng) ** 2 + (end.lat - start.lat) ** 2;
  return dot <= lengthSquared;
}

export function isInsideGeofence(point: GeoCoordinate, polygon: GeoCoordinate[]): boolean {
  if (!isValidCoordinate(point) || polygon.length < 3 || !polygon.every(isValidCoordinate)) {
    return false;
  }

  let inside = false;
  for (let i = 0, previous = polygon.length - 1; i < polygon.length; previous = i++) {
    const a = polygon[previous];
    const b = polygon[i];
    if (pointOnSegment(point, a, b)) return true;
    const crossesLatitude = (a.lat > point.lat) !== (b.lat > point.lat);
    if (crossesLatitude) {
      const crossingLng = ((b.lng - a.lng) * (point.lat - a.lat)) / (b.lat - a.lat) + a.lng;
      if (point.lng < crossingLng) inside = !inside;
    }
  }
  return inside;
}

export async function getFokontanyNode(nodeId: string): Promise<FokontanyNode | null> {
  const snapshot = await getDoc(doc(requireFirestore(), nodesCollection, nodeId));
  if (!snapshot.exists()) return null;
  const record = snapshot.data();
  if (typeof record.communeCode !== "string" || typeof record.supervisorId !== "string"
    || !Array.isArray(record.geofencePolygon) || record.geofencePolygon.length < 3
    || !record.geofencePolygon.every(isValidCoordinate)
    || !Number.isInteger(record.activeHouseholdsCount) || typeof record.lastSyncedTimestamp !== "string") {
    return null;
  }
  return { ...record, nodeId: snapshot.id } as FokontanyNode;
}

export async function validateFokontanyBoundary(
  nodeId: string,
  coordinates: GeoCoordinate,
): Promise<boolean> {
  if (!nodeId || !isValidCoordinate(coordinates)) return false;
  const node = await getFokontanyNode(nodeId);
  return node ? isInsideGeofence(coordinates, node.geofencePolygon) : false;
}

export async function saveFokontanyNode(
  node: Omit<FokontanyNode, "lastSyncedTimestamp"> & { lastSyncedTimestamp?: string },
): Promise<void> {
  if (!node.nodeId || !node.communeCode || !node.supervisorId || node.geofencePolygon.length < 3) {
    throw new Error("A node needs identifiers, a supervisor, and a polygon with at least three points.");
  }
  if (!node.geofencePolygon.every(isValidCoordinate) || !Number.isInteger(node.activeHouseholdsCount) || node.activeHouseholdsCount < 0) {
    throw new Error("The node contains invalid geofence coordinates or household count.");
  }
  const record: FokontanyNode = {
    ...node,
    lastSyncedTimestamp: node.lastSyncedTimestamp ?? new Date().toISOString(),
  };
  await setDoc(doc(requireFirestore(), nodesCollection, node.nodeId), record, { merge: true });
}

export async function bindHouseholdQrMetadata(metadata: HouseholdQrMetadata): Promise<void> {
  const qrIdentifier = normalizeQrIdentifier(metadata.qrIdentifier);
  if (!metadata.householdId || !metadata.fokontanyNodeId || !metadata.communeCode || !qrIdentifier) {
    throw new Error("Household QR metadata is incomplete.");
  }
  if (!Number.isFinite(Date.parse(metadata.registeredAt)) || !Number.isFinite(Date.parse(metadata.updatedAt))) {
    throw new Error("Household QR metadata timestamps must be valid dates.");
  }
  const store = requireFirestore();
  const householdRef = doc(store, householdsCollection, metadata.householdId);
  const node = await getFokontanyNode(metadata.fokontanyNodeId);
  if (!node) throw new Error("The referenced Fokontany node does not exist or is invalid.");
  if (node.communeCode !== metadata.communeCode) {
    throw new Error("Household commune code does not match the Fokontany node.");
  }

  await setDoc(householdRef, {
    qrMetadata: { ...metadata, qrIdentifier },
    fokontanyNodeId: metadata.fokontanyNodeId,
    communeCode: metadata.communeCode,
    updatedAt: metadata.updatedAt,
  }, { merge: true });
}

export function normalizeQrIdentifier(value: string): string {
  return value.trim().normalize("NFKC").toUpperCase().replace(/[\s-]+/g, "");
}

export async function findHouseholdByQrIdentifier(value: string): Promise<HouseholdQrLookupResult | null> {
  const qrIdentifier = normalizeQrIdentifier(value);
  if (!qrIdentifier) return null;
  const snapshot = await getDocs(query(
    collection(requireFirestore(), householdsCollection),
    where("qrMetadata.qrIdentifier", "==", qrIdentifier),
  ));
  if (snapshot.docs.length !== 1) return null;
  const match = snapshot.docs[0];
  const record = match.data();
  if (typeof record.fokontanyNodeId !== "string" || typeof record.communeCode !== "string"
    || !record.qrMetadata || typeof record.qrMetadata !== "object") return null;
  return {
    householdId: match.id,
    fokontanyNodeId: record.fokontanyNodeId,
    communeCode: record.communeCode,
    qrMetadata: record.qrMetadata as HouseholdQrMetadata,
  };
}

export const fokontanyCollections = { nodes: nodesCollection, households: householdsCollection } as const;
