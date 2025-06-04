// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: process.env.API_KEY_FIREBASE,
  authDomain: "render-me-4931c.firebaseapp.com",
  projectId: "render-me-4931c",
  storageBucket: "render-me-4931c.firebasestorage.app",
  messagingSenderId: "170245876946",
  appId: "1:170245876946:web:78aaaa75c09d5fdd9c510b",
  measurementId: "G-8MFF7JJYC7",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
