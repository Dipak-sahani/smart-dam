import { initializeApp } from "firebase/app";
import { getDatabase, ref, onValue, query, limitToLast, orderByChild } from "firebase/database";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);

// Helper for subscribing to dam stats
export const subscribeToDamStats = (callback) => {
  const damRef = ref(db, 'current');
  return onValue(damRef, (snapshot) => {
    const data = snapshot.val();
    console.log("Firebase Raw Data (current):", data);
    callback(data);
  });
};

// Helper for subscribing to history
export const subscribeToHistory = (callback) => {
  const historyRef = ref(db, 'history');
  return onValue(historyRef, (snapshot) => {
    const data = snapshot.val();
    console.log("History Data Received:", data);
    callback(data);
  }, (error) => {
    console.error("Firebase History Error:", error);
  });
};
