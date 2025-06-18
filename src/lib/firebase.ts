// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_API_KEY_FIREBASE,
  authDomain: "render-me-4931c.firebaseapp.com",
  projectId: "render-me-4931c",
  storageBucket: "render-me-4931c.firebasestorage.app",
  messagingSenderId: "170245876946",
  appId: "1:170245876946:web:78aaaa75c09d5fdd9c510b",
  measurementId: "G-8MFF7JJYC7",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
