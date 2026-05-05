// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyACsjcetBGJRDIY1MXZqDyOoQW_eQGv5zc",
  authDomain: "ultimolab-f6991.firebaseapp.com",
  projectId: "ultimolab-f6991",
  storageBucket: "ultimolab-f6991.firebasestorage.app",
  messagingSenderId: "50176840705",
  appId: "1:50176840705:web:c860ac65649543fda95c00"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const authService = getAuth(app);
