
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC82Y9Z5Dt141-hpGFBDtN4sEqsGNL18DQ",
  authDomain: "mvps-vip.firebaseapp.com",
  projectId: "mvps-vip",
  storageBucket: "mvps-vip.firebasestorage.app",
  messagingSenderId: "1095683043946",
  appId: "1:1095683043946:web:232d5eb4251e54d26e9013"
};

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode> 
    <App />
  </React.StrictMode>
);

const app = initializeApp(firebaseConfig);
