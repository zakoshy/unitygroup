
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
  
  const hasConfig = firebaseConfig && firebaseConfig.apiKey && firebaseConfig.apiKey !== "";

  if (getApps().length > 0) {
    app = getApp();
  } else {
    // Initialize with placeholders if config is missing to avoid immediate crash
    // but log a warning for the developer.
    if (!hasConfig) {
      console.warn("Firebase configuration is missing or invalid. Please check your environment variables in src/firebase/config.ts");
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

  // We wrap these in a proxy-like check or just return them. 
  // If the key is invalid, these calls might still throw in some SDK versions,
  // but initializeApp is the primary gatekeeper.
  const auth = getAuth(app);
  const db = getFirestore(app);
  
  return { app, auth, db };
}

export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './auth/use-user';
