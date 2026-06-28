// firebase-config.js - شاكال للزيوت
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAf2PAQhCVSHYuhV2sqb4-dwGt2vFXa6nU",
  authDomain: "shakal-oil.firebaseapp.com",
  projectId: "shakal-oil",
  storageBucket: "shakal-oil.firebasestorage.app",
  messagingSenderId: "416093218862",
  appId: "1:416093218862:web:6c5732df977b49414517bf",
  measurementId: "G-JX9L7PC4WK"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export { onAuthStateChanged };
