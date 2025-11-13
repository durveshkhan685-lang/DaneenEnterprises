// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDrGHhWkLC1h7S1cf1g1yDNnuVl9Vy3l7s",
  authDomain: "danin-enterprises.firebaseapp.com",
  projectId: "danin-enterprises",
  storageBucket: "danin-enterprises.appspot.com",
  messagingSenderId: "1073173206696",
  appId: "1:1073173206696:web:4bc123cd81a50e5633d49d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);
