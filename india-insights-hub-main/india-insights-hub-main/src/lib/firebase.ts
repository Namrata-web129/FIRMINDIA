import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAljKe4tlqy8brD8HhVM8R0Es84ON21Sio",
  authDomain: "firmindia-8418b.firebaseapp.com",
  projectId: "firmindia-8418b",
  storageBucket: "firmindia-8418b.firebasestorage.app",
  messagingSenderId: "869850234396",
  appId: "1:869850234396:web:c33e5414bd623c404d29d9",
  measurementId: "G-3BNSP8R71P"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
