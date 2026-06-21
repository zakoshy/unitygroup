
'use client';

import { initializeFirebase } from '@/firebase';

// Initialize and export services for backward compatibility with existing code.
// We call this here to ensure they are available for top-level imports.
const { auth, db, app } = initializeFirebase();

export { auth, db, app };
