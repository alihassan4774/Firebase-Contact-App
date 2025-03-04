// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBJlk4ZRDMLhV52M68DestvgVKU3HaWwE4",
  authDomain: "vite-contact-2a08c.firebaseapp.com",
  projectId: "vite-contact-2a08c",
  storageBucket: "vite-contact-2a08c.firebasestorage.app",
  messagingSenderId: "50914160817",
  appId: "1:50914160817:web:00f56167570df363b6b290"
};

// Initialize Firebase
  export const app = initializeApp(firebaseConfig);
  export const db = getFirestore(app);