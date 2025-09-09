// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAjjqmEQRpUlKgbRIi7NiwEjYyOhamsasE",
  authDomain: "academicdb-90e1a.firebaseapp.com",
  projectId: "academicdb-90e1a",
  storageBucket: "academicdb-90e1a.appspot.com",
  messagingSenderId: "73131240470",
  appId: "1:73131240470:web:25d192131e1de024c45937",
  measurementId: "G-D1YMG9WLPX",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default app;
