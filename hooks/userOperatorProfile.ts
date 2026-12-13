import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

// 1. Explicitly define what data can be updated
interface ProfileUpdate {
  name?: string;
  contactEmail?: string;
  contactPhone?: string;
  officeAddress?: string;
}

// This client check improves feedback; Firestore rules independently verify
// the provisioned operator record and allowed field changes.
interface AuthenticatedUser {
  role: 'operator_admin' | string;
  operatorId: string;
}

// 3. Accept the user as a parameter instead of invoking a missing hook
export const updateOperatorProfile = async (
  operatorId: string, 
  data: ProfileUpdate, 
  currentUser: AuthenticatedUser | null
) => {
  // Authorization verification
  if (!currentUser || currentUser.role !== 'operator_admin' || currentUser.operatorId !== operatorId) {
    throw new Error('Unauthorized');
  }
  if (!db) throw new Error('Firebase Firestore is not configured.');

  const operatorRef = doc(db, 'operators', operatorId);
  await updateDoc(operatorRef, {
    ...data,
    updatedAt: serverTimestamp(),
  });
};
