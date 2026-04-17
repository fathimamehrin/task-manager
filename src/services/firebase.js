import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCBmPAUGhG4AqwKO2h98G8iuyq8ckIbbNY",
  authDomain: "task-manager-3c144.firebaseapp.com",
  projectId: "task-manager-3c144",
  storageBucket: "task-manager-3c144.appspot.com",
  messagingSenderId: "1047041582764",
  appId: "1:1047041582764:web:721f2487a0c602f34d2109",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);