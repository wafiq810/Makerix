import { getApps, initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC3WOVff9NLOIyuUnpkbPpG9e-WbOwugQ8",
  authDomain: "makerix-1b7e5.firebaseapp.com",
  projectId: "makerix-1b7e5",
  storageBucket: "makerix-1b7e5.firebasestorage.app",
  messagingSenderId: "212782039381",
  appId: "1:212782039381:web:5f363536945c8874d8afdc",
};

const firebaseApp = getApps()[0] ?? initializeApp(firebaseConfig);
export const db = getFirestore(firebaseApp);
