
'use client';

import { initializeApp, getApps, FirebaseApp, getApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import { firebaseConfig } from './config';

/**
 * Initializes Firebase services safely.
 * Checks if an app already exists to prevent duplicate initialization.
 * Handles missing configuration gracefully to avoid crashing the application.
 */
export function initializeFirebase(): {
  app: FirebaseApp;
  auth: Auth;
  db: Firestore;
} {
  let app: FirebaseApp;
  
  // Verify if environment variables are actually populated (important for Vercel troubleshooting)
  const hasConfig = !!(firebaseConfig && firebaseConfig.apiKey && firebaseConfig.apiKey !== "");

  if (getApps().length > 0) {
    app = getApp();
  } else {
    if (!hasConfig) {
      console.warn("CRITICAL: Firebase configuration is missing. Ensure NEXT_PUBLIC_ environment variables are set in Vercel.");
    }
    
    app = initializeApp(hasConfig ? firebaseConfig : {
      apiKey: "placeholder-key",
      authDomain: "placeholder.firebaseapp.com",
      projectId: "placeholder-id",
      storageBucket: "placeholder.appspot.com",
      messagingSenderId: "000000000000",
      appId: "0:000000000000:web:0000000000000000000000"
    });
  }

  const auth = getAuth(app);
  const db = getFirestore(app);
  
  return { app, auth, db };
}

export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './auth/use-user';
