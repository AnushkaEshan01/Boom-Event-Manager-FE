import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth"; 

const firebaseConfig = {
  apiKey: "AIzaSyAp0oB0lxgNUv_UfWgyyJV7Gb4pLEB-NJo",
  authDomain: "company-web-8fd0a.firebaseapp.com",
  projectId: "company-web-8fd0a",
  storageBucket: "company-web-8fd0a.firebasestorage.app",
  messagingSenderId: "582786423264",
  appId: "1:582786423264:web:ffdc1a98ae4452f6843385",
  measurementId: "G-5W9BP5L04S"
};


const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);
export const auth = getAuth(app); 