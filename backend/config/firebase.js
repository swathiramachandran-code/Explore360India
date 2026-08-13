const admin = require('firebase-admin');

let firebaseAdmin = null;

const initFirebaseAdmin = () => {
  if (admin.apps.length > 0) {
    return admin.app();
  }

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY
    ? process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n')
    : null;

  if (projectId && clientEmail && privateKey) {
    try {
      firebaseAdmin = admin.initializeApp({
        credential: admin.credential.cert({
          projectId,
          clientEmail,
          privateKey,
        }),
      });
      console.log('[Firebase Admin] Initialized with Service Account');
    } catch (err) {
      console.warn('[Firebase Admin Warning] Error initializing with credentials:', err.message);
    }
  } else {
    console.log('[Firebase Admin] Environment variables not set. OTP fallback mode active.');
  }

  return firebaseAdmin;
};

module.exports = { initFirebaseAdmin, admin };
