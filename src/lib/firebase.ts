import { getAnalytics, type Analytics } from 'firebase/analytics';
import { getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  updateProfile,
  type Auth,
  type User as FirebaseUser,
} from 'firebase/auth';
import { doc, getDoc, getFirestore, setDoc, type Firestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.authDomain && firebaseConfig.projectId
);

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let analytics: Analytics | null = null;

if (isFirebaseConfigured) {
  app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  if (typeof window !== 'undefined' && firebaseConfig.measurementId) {
    analytics = getAnalytics(app);
  }
}

export { analytics, auth, db };

export async function firebaseLoginEmail(email: string, password: string) {
  if (!auth) throw new Error('Firebase is not configured yet.');
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export async function firebaseRegisterEmail(email: string, password: string, displayName: string) {
  if (!auth) throw new Error('Firebase is not configured yet.');
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  if (displayName) {
    await updateProfile(cred.user, { displayName });
  }
  if (db) {
    try {
      await setDoc(
        doc(db, 'customers', cred.user.uid),
        {
          uid: cred.user.uid,
          full_name: displayName,
          email,
          page_credits: 160,
          created_at: new Date().toISOString(),
        },
        { merge: true }
      );
    } catch {
      // Firestore rules may restrict writes until configured; Auth account is still created.
    }
  }
  return cred.user;
}

export async function firebaseLoginGoogle() {
  if (!auth) throw new Error('Firebase is not configured yet.');
  const provider = new GoogleAuthProvider();
  const cred = await signInWithPopup(auth, provider);
  if (db) {
    try {
      const ref = doc(db, 'customers', cred.user.uid);
      const snap = await getDoc(ref);
      if (!snap.exists()) {
        await setDoc(ref, {
          uid: cred.user.uid,
          full_name: cred.user.displayName || 'FASL Reader',
          email: cred.user.email || '',
          avatar: cred.user.photoURL || '',
          page_credits: 120,
          created_at: new Date().toISOString(),
        });
      }
    } catch {
      // Firestore rules may restrict reads/writes until configured.
    }
  }
  return cred.user;
}

export async function firebaseLogout() {
  if (!auth) return;
  await firebaseSignOut(auth);
}

export async function firebaseResetPassword(email: string) {
  if (!auth) throw new Error('Firebase is not configured yet.');
  await sendPasswordResetEmail(auth, email);
}

export function subscribeFirebaseAuth(cb: (user: FirebaseUser | null) => void) {
  if (!auth) return () => {};
  return onAuthStateChanged(auth, cb);
}

export async function fetchCustomerProfileFromFirestore(
  uid: string
): Promise<Record<string, unknown> | null> {
  if (!db) return null;
  try {
    const snap = await getDoc(doc(db, 'customers', uid));
    return snap.exists() ? (snap.data() as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

export async function syncCustomerProfileToFirestore(
  uid: string,
  profile: Record<string, unknown>
) {
  if (!db) return;
  try {
    await setDoc(doc(db, 'customers', uid), profile, { merge: true });
  } catch {
    // Ignore Firestore permission errors if rules are not yet configured.
  }
}
