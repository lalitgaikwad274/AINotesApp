// firebaseConfig.js
import { initializeApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: "AIzaSyDVt3_WtMPqVep_v0U9WB7kJS6mR5gubj8",
  authDomain: "mldemo-9804b.firebaseapp.com",
  projectId: "mldemo-9804b",
  storageBucket: "mldemo-9804b.appspot.com",
  appId: "1:987695537296:android:e4d5ed1e8c9d61bbcb8c15"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);

export default firebaseApp;