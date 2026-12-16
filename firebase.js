
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBaBu13Ze5BxZGSfSM8Gf8PlzAioF4OlNk",
  authDomain: "foodbridge-15a13.firebaseapp.com",
  projectId: "foodbridge-15a13",
  storageBucket: "foodbridge-15a13.firebasestorage.app",
  messagingSenderId: "593806656075",
  appId: "1:593806656075:web:8322e53e536bd6723a03ce",
  measurementId: "G-LZWR1XMRQ2"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
