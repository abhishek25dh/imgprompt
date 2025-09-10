// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// PASTE THE firebaseConfig OBJECT YOU COPIED FROM THE FIREBASE CONSOLE HERE
const firebaseConfig = {
  apiKey: "AIzaSyBWKMa5DbFb8vIafvQy7bBnzfvo7n9l1I4",
  authDomain: "imgprompt-e107c.firebaseapp.com",
  projectId: "imgprompt-e107c",
  storageBucket: "imgprompt-e107c.firebasestorage.app",
  messagingSenderId: "920916802882",
  appId: "1:920916802882:web:bf557a3874d79fe0a0dcdb",
  measurementId: "G-KRYL6CEFXP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Get a reference to the Firestore database
const db = getFirestore(app);

// Export the database reference so we can use it in other files
export { db };
