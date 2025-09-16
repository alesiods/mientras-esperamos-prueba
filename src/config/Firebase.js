// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAJMS4uFAJPMtKvLZTWwodjd2_FCRxYX0g",
  authDomain: "mientras-esperamos-prueba.firebaseapp.com",
  projectId: "mientras-esperamos-prueba",
  storageBucket: "mientras-esperamos-prueba.firebasestorage.app",
  messagingSenderId: "934413207791",
  appId: "1:934413207791:web:893edee5ba90324346331a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);