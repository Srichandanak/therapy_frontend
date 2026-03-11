// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// 🔹 Replace with your Firebase config (from Firebase Console)
const firebaseConfig = {
    apiKey: "AIzaSyC9gUviXFq07XwycXBhxjDSpBNwsOjxCOs",
    authDomain: "therapyeasy-e46d5.firebaseapp.com",
    projectId: "therapyeasy-e46d5",
    storageBucket: "therapyeasy-e46d5.firebasestorage.app",
    messagingSenderId: "780396333410",
    appId: "1:780396333410:web:b892bedf2fc5c75ea0443b"
  };

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
