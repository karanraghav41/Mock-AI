import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { GoogleAuthProvider } from "firebase/auth";

const firebaseApiKey = import.meta.env.VITE_FIREBASE_API_KEY;

if (!firebaseApiKey) {
  console.warn(
    "Firebase is not configured. Add VITE_FIREBASE_API_KEY to client/.env to enable Google sign-in.",
  );
}

const firebaseConfig = {
  apiKey: firebaseApiKey || "AIzaSyCfRFZSYSdntVIGpX0ognEyYckXqfHX-b0",
  authDomain: "mockai-karan.firebaseapp.com",
  projectId: "mockai-karan",
  storageBucket: "mockai-karan.firebasestorage.app",
  messagingSenderId: "658807780139",
  appId: "1:658807780139:web:287f78969b893ba9d20b6e",
  measurementId: "G-EXKT095WKP",
};

const app = firebaseApiKey ? initializeApp(firebaseConfig) : null;
const auth = app ? getAuth(app) : null;
const provider = app ? new GoogleAuthProvider() : null;

export { auth, provider };