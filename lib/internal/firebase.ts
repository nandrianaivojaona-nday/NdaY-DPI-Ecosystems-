import { auth, db, isFirebaseConfigured } from "@/lib/firebase";

export const firebaseConfigured = isFirebaseConfigured;

export function getInternalServices() {
  if (!firebaseConfigured || !auth || !db) return null;
  return { auth, db };
}
