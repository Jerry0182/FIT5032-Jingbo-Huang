// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC2QGuGI_PJngNRxSbxEixy0VMGRVoBA0Y",
  authDomain: "fit5032-wk7-80896.firebaseapp.com",
  projectId: "fit5032-wk7-80896",
  storageBucket: "fit5032-wk7-80896.firebasestorage.app",
  messagingSenderId: "573806761158",
  appId: "1:573806761158:web:19e143d24b0c88d26573c7"
};

// Initialize Firebase
initializeApp(firebaseConfig);
const db = getFirestore()
export default db
