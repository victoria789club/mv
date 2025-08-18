// src/firebase.js
import { initializeApp } from "firebase/app";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC82Y9Z5Dt141-hpGFBDtN4sEqsGNL18DQ",
  authDomain: "mvps-vip.firebaseapp.com",
  projectId: "mvps-vip",
  storageBucket: "mvps-vip.firebasestorage.app",
  messagingSenderId: "1095683043946",
  appId: "1:1095683043946:web:232d5eb4251e54d26e9013"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export the initialized app object
export { app };