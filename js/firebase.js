import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDXezIYxu9BeHkJem-e2pXxIlRKzDHqWJo",
  authDomain: "autofly-da58e.firebaseapp.com",
  projectId: "autofly-da58e",
  storageBucket: "autofly-da58e.firebasestorage.app",
  messagingSenderId: "561918929527",
  appId: "1:561918929527:web:032ecd357fb173a3c43472",
  measurementId: "G-DYTZE1P11Y"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

