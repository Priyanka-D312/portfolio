
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

 


  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyBGnaQM1FYiGfaaCvPkYOhHqCtcd6WNDGo",
    authDomain: "portfolio-7f40b.firebaseapp.com",
    projectId: "portfolio-7f40b",
    storageBucket: "portfolio-7f40b.firebasestorage.app",
    messagingSenderId: "849398293044",
    appId: "1:849398293044:web:323cef6cad7abc77a4a061"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  // Initialize Firestore
export const db = getFirestore(app);

