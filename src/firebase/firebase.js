import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCo0dHbCNInuENuqldbmUpuf5djNCpAtD0",
  authDomain: "pathguard-c3a65.firebaseapp.com",
  databaseURL: "https://pathguard-c3a65-default-rtdb.firebaseio.com",
  projectId: "pathguard-c3a65",
  storageBucket: "pathguard-c3a65.firebasestorage.app",
  messagingSenderId: "207670698099",
  appId: "1:207670698099:web:66cb10844fe4601e9d8a06"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);
