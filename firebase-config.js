import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";


const firebaseConfig = {
  apiKey: "AIzaSyDhYMmwm6pJiyP4KFwYWIurUCirIyCPs18",
  authDomain: "hundeklubben-2itvov.firebaseapp.com",
  projectId: "hundeklubben-2itvov",
  storageBucket: "hundeklubben-2itvov.firebasestorage.app",
  messagingSenderId: "1047529060167",
  appId: "1:1047529060167:web:5a20b2cc35b72b1518be62"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);