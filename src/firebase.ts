import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyAKqR-bSJ_6aAd9P9Z9W5XOpSLx2KTbNw',
  authDomain: 'geometria-760b8.firebaseapp.com',
  projectId: 'geometria-760b8',
  storageBucket: 'geometria-760b8.firebasestorage.app',
  messagingSenderId: '442978325535',
  appId: '1:442978325535:web:e7c9cc4f185f4b29edf12a',
  measurementId: 'G-Z2458ZFCDL',
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
