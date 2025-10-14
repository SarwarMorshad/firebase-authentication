// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDd_vWUit3AgcUzmyjuPT_88TjBf_hEung",
  authDomain: "simple-firebase-auth-d6212.firebaseapp.com",
  projectId: "simple-firebase-auth-d6212",
  storageBucket: "simple-firebase-auth-d6212.firebasestorage.app",
  messagingSenderId: "83303749399",
  appId: "1:83303749399:web:a7d3b8e2e7a312db8e8952",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

export default auth;
