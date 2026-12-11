
import { initializeApp, getApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCwsRduEFFFjQNEKTqL3CSqw3y1beUCQ1g",
  authDomain: "aappmobile.firebaseapp.com",
  projectId: "aappmobile",
  storageBucket: "aappmobile.firebasestorage.app",
  messagingSenderId: "978637506061",
  appId: "1:978637506061:web:4f368f7fe1c3abd7363744"
};

const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApp();

const db = getFirestore(app);

export { app, db };
