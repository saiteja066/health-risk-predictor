import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDbQupHr4ouI8figuzpOfKGwrgxI7MTb6w",
  authDomain: "health-risk-predictor-6b5f5.firebaseapp.com",
  projectId: "health-risk-predictor-6b5f5",
  storageBucket: "health-risk-predictor-6b5f5.firebasestorage.app",
  messagingSenderId: "25581011504",
  appId: "1:25581011504:web:2c13d4034ffea7c3bca3f5",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
