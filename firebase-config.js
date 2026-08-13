/* =====================================================================
   EXPLORE360 INDIA — FIREBASE EMAIL & PASSWORD AUTHENTICATION CONFIG
   ===================================================================== */

// Firebase Project Credentials Configuration (Explore360 India)
const firebaseConfig = {
  apiKey: "AIzaSyC8Q3FgoUG-dNrMTmAA9iLyfwkBSpmrZ0s",
  authDomain: "explore360india-ce2b9.firebaseapp.com",
  projectId: "explore360india-ce2b9",
  storageBucket: "explore360india-ce2b9.firebasestorage.app",
  messagingSenderId: "581422653313",
  appId: "1:581422653313:web:366f3e8099fd2e4d4c5280",
  measurementId: "G-TPE3PZR5BG"
};

let firebaseInitPromise = null;

/**
 * Dynamically ensures Firebase App & Auth SDK scripts are loaded & initialized
 */
function ensureFirebaseSDKLoaded() {
  if (firebaseInitPromise) return firebaseInitPromise;

  firebaseInitPromise = new Promise((resolve) => {
    let attempts = 0;
    const maxAttempts = 60; // Wait up to 3 seconds for existing DOM script tags

    const checkExisting = setInterval(() => {
      attempts++;
      if (typeof firebase !== 'undefined' && typeof firebase.auth === 'function') {
        clearInterval(checkExisting);
        if (!firebase.apps.length) {
          try {
            firebase.initializeApp(firebaseConfig);
            console.log('[Firebase Web SDK] Initialized successfully');
            
            // Set persistence to LOCAL so session survives page reloads
            firebase.auth().setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch((err) => {
              console.warn('[Firebase Auth Persistence Warning]', err.message);
            });

            // Listen for Auth state changes
            firebase.auth().onAuthStateChanged((user) => {
              if (user) {
                console.log('[Firebase Auth State] User authenticated:', user.email);
              } else {
                console.log('[Firebase Auth State] User signed out');
              }
            });
          } catch (e) {
            console.warn('[Firebase Init Warning]', e.message);
          }
        }
        return resolve(true);
      }

      if (attempts >= maxAttempts) {
        clearInterval(checkExisting);
        
        // Helper to dynamically load external script if missing from DOM
        const loadScript = (src) => {
          return new Promise((res, rej) => {
            const existingScript = document.querySelector(`script[src="${src}"]`);
            if (existingScript) return res(true);
            const script = document.createElement('script');
            script.src = src;
            script.onload = () => res(true);
            script.onerror = () => rej(new Error(`Failed to load ${src}`));
            document.head.appendChild(script);
          });
        };

        const appSdkUrl = 'https://www.gstatic.com/firebasejs/10.8.0/firebase-app-compat.js';
        const authSdkUrl = 'https://www.gstatic.com/firebasejs/10.8.0/firebase-auth-compat.js';

        loadScript(appSdkUrl)
          .then(() => loadScript(authSdkUrl))
          .then(() => {
            if (typeof firebase !== 'undefined' && typeof firebase.auth === 'function') {
              if (!firebase.apps.length) {
                firebase.initializeApp(firebaseConfig);
                firebase.auth().setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(() => {});
              }
              resolve(true);
            } else {
              resolve(false);
            }
          })
          .catch(() => resolve(false));
      }
    }, 50);
  });

  return firebaseInitPromise;
}

// Auto-run load check on file parse
ensureFirebaseSDKLoaded();

/**
 * Sign In user using Firebase Email & Password
 */
async function signInWithFirebaseEmailPassword(email, password) {
  console.log('[Firebase Auth Log] Sign in initiated for:', email);
  const isLoaded = await ensureFirebaseSDKLoaded();

  if (!isLoaded || typeof firebase === 'undefined' || typeof firebase.auth !== 'function') {
    console.error('[Firebase Auth Error] SDK unavailable');
    return { 
      success: false, 
      message: 'Firebase Authentication SDK is not loaded. Please check your network connection.' 
    };
  }

  try {
    const userCredential = await firebase.auth().signInWithEmailAndPassword(email, password);
    const user = userCredential.user;
    const idToken = await user.getIdToken();
    console.log('[Firebase Auth Log] Sign in successful:', user.email);
    return {
      success: true,
      user: {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName || user.email.split('@')[0]
      },
      idToken
    };
  } catch (error) {
    console.error('[Firebase Sign In Error]', error);
    let errorMsg = 'Failed to sign in. Please check your credentials.';
    if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
      errorMsg = 'Invalid email address or password. Please try again.';
    } else if (error.code === 'auth/invalid-email') {
      errorMsg = 'Please enter a valid email address.';
    } else if (error.code === 'auth/too-many-requests') {
      errorMsg = 'Access to this account has been temporarily disabled due to many failed login attempts.';
    } else if (error.code === 'auth/network-request-failed') {
      errorMsg = 'Network connection failed. Please check your internet connection.';
    }
    return { success: false, message: errorMsg, code: error.code };
  }
}

/**
 * Sign Up new user using Firebase Email & Password
 */
async function signUpWithFirebaseEmailPassword(email, password, displayName = '') {
  console.log('[Firebase Auth Log] Sign up initiated for:', email);
  const isLoaded = await ensureFirebaseSDKLoaded();

  if (!isLoaded || typeof firebase === 'undefined' || typeof firebase.auth !== 'function') {
    return { 
      success: false, 
      message: 'Firebase Authentication SDK is not loaded. Please check your network connection.' 
    };
  }

  try {
    const userCredential = await firebase.auth().createUserWithEmailAndPassword(email, password);
    const user = userCredential.user;
    if (displayName && user.updateProfile) {
      await user.updateProfile({ displayName });
    }
    const idToken = await user.getIdToken();
    console.log('[Firebase Auth Log] Account created successfully:', user.email);
    return {
      success: true,
      user: {
        uid: user.uid,
        email: user.email,
        displayName: displayName || user.email.split('@')[0]
      },
      idToken
    };
  } catch (error) {
    console.error('[Firebase Sign Up Error]', error);
    let errorMsg = 'Failed to create account. Please try again.';
    if (error.code === 'auth/email-already-in-use') {
      errorMsg = 'This email address is already registered. Please sign in instead.';
    } else if (error.code === 'auth/weak-password') {
      errorMsg = 'Password should be at least 6 characters long.';
    } else if (error.code === 'auth/invalid-email') {
      errorMsg = 'Please enter a valid email address.';
    } else if (error.code === 'auth/network-request-failed') {
      errorMsg = 'Network connection failed. Please check your internet connection.';
    }
    return { success: false, message: errorMsg, code: error.code };
  }
}

/**
 * Sign Out active Firebase user
 */
async function signOutFirebaseUser() {
  if (typeof firebase !== 'undefined' && firebase.auth) {
    try {
      await firebase.auth().signOut();
      localStorage.removeItem('currentUser');
      console.log('[Firebase Auth Log] User signed out successfully');
    } catch (e) {
      console.warn('[Firebase Auth Logout Error]', e.message);
    }
  }
}

window.signInWithFirebaseEmailPassword = signInWithFirebaseEmailPassword;
window.signUpWithFirebaseEmailPassword = signUpWithFirebaseEmailPassword;
window.signOutFirebaseUser = signOutFirebaseUser;
window.ensureFirebaseSDKLoaded = ensureFirebaseSDKLoaded;
