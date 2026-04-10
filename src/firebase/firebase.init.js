// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyABDRxa6zVWb6VEPICtrWHAnYUpmm7zvLE",
  authDomain: "fir-react-auth-82e7f.firebaseapp.com",
  projectId: "fir-react-auth-82e7f",
  storageBucket: "fir-react-auth-82e7f.firebasestorage.app",
  messagingSenderId: "786182872912",
  appId: "1:786182872912:web:5a25696e6318a38e635655"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);