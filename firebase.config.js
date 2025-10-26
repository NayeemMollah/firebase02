// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyB-1cMDYd-Sqf1KgtgxGBmxifGph3tkgYg",
  authDomain: "fireagun.firebaseapp.com",
  databaseURL: "https://fireagun-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "fireagun",
  storageBucket: "fireagun.firebasestorage.app",
  messagingSenderId: "849104238842",
  appId: "1:849104238842:web:9809224c14424870ed3143",
  measurementId: "G-NLM9NK4QXL"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default firebaseConfig;