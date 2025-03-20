// Import the functions you need from the SDKs you need

import { initializeApp, FirebaseApp } from "firebase/app";
import { getAuth, Auth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyByeFC1-tFLsv_asFkGTucWb6fqCwdR81A",
  authDomain: "thealteroffice-f1262.firebaseapp.com",
  projectId: "thealteroffice-f1262",
  storageBucket: "thealteroffice-f1262.firebasestorage.app",
  messagingSenderId: "394372138503",
  appId: "1:394372138503:web:a9a638384d79f865f04ca2",
  measurementId: "G-PBG2KQB2WE"
};

// Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const auth=getAuth(app)

// const provider=new GoogleAuthProvider();
// export {auth,provider};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getFirestore(app);
const storage = getStorage(app); // Storage initialize chesam ra

export { auth, provider, db, storage };

