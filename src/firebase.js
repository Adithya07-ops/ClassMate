import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCxZYU6ebQZ9NRgOSnFevMEEEBjTh_6joI",
  authDomain: "classmate-d6b8d.firebaseapp.com",
  projectId: "classmate-d6b8d",
  storageBucket: "classmate-d6b8d.firebasestorage.app",
  messagingSenderId: "9369809458",
  appId: "1:9369809458:web:3955e201e6e761bbac822b"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);