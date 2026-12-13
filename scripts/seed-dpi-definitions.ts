// scripts/seed-dpi-definitions.ts
//
// Seeds DPI definitions into Firestore.
//
// Usage:
//   npm run seed:dpi-definitions
//
// Idempotent — safe to re-run.

import { initializeApp, cert, getApps } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import type { DpiDefinition } from "../lib/domain/dpi/types";

const FAKO: Omit<
  DpiDefinition,
  "createdAt" | "createdBy" | "updatedAt" | "updatedBy" | "version"
> = {
  id: "fako",
  name: "NdaY'Fako",
  shortName: "Fako",
  sector: "waste",
  status: "OPERATIONAL",
  publishedAt: Date.now(),

  public: {
    tagline: "Waste management and circular economy",
    description:
      "Subscription-based waste collection for households, businesses, and communes. " +
      "Funds are held until each verified and accepted pickup.",
    icon: "♻",
    accentColor: "#3a8c64",
    sectors: ["waste", "circular economy", "environment"],
    territories: ["Antananarivo", "Ranomafana", "Toamasina"],
  },

  actors: {
    PROVIDER:    { label: "Waste Operator", plural: "Waste Operators" },
    FIELD_AGENT: { label: "Collector",      plural: "Collectors" },
    CUSTOMER:    { label: "Household",      plural: "Households" },
    PARTNER:     { label: "Recycler",       plural: "Recyclers" },
    AUTHORITY:   { label: "Commune",        plural: "Communes" },
  },

  capabilities: {
    subscription: true,
    orders: false,
    bookings: false,
    appointments: false,
    contracts: true,
    qrTracking: true,
    gisTracking: true,
    offlineField: true,
    escrow: true,
    disputeFlow: true,
  },

  engagementKind: "SUBSCRIPTION",

  money: {
    currency: "MGA",
    feePercent: 15,
    paymentMethods: [
      "MVOLA",
      "ORANGE_MONEY",
      "AIRTEL_MONEY",
      "VISA",
      "BANK_TRANSFER",
      "CASH",
    ],
    escrowRequired: true,
    acknowledgementWindowHours: 72,
  },

  kpiIds: [
    "active-subscriptions",
    "kg-recycled",
    "verified-pickups",
    "households-served",
    "co2-avoided",
  ],

  domainCollections: ["bins", "bags", "collectionCycles", "wasteStreams"],

  isReference: true,
};

async function main() {
  if (getApps().length === 0) {
    initializeApp({
      credential: cert({
        projectId: process.env.FIREBASE_PROJECT_ID!,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL!,
        privateKey: (process.env.FIREBASE_PRIVATE_KEY ?? "").replace(/\\n/g, "\n"),
      }),
    });
  }
  const db = getFirestore();
  const ref = db.collection("dpiDefinitions").doc("fako");
  const existing = await ref.get();

  const now = Date.now();
  const next: DpiDefinition = {
    ...FAKO,
    version: existing.exists ? (existing.data()!.version ?? 0) + 1 : 1,
    createdAt: existing.exists ? existing.data()!.createdAt : now,
    createdBy: existing.exists ? existing.data()!.createdBy : "seed",
    updatedAt: now,
    updatedBy: "seed",
  };

  await ref.set(next);
  console.log(`✓ Seeded dpiDefinitions/fako (v${next.version})`);
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});