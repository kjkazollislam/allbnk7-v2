import { initializeApp } from 'firebase/app';
import {
  getDatabase,
  ref,
  set,
  update,
  remove,
  onValue,
  get,
  query,
  orderByChild,
  equalTo,
  serverTimestamp,
} from 'firebase/database';
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updatePassword,
} from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyBJY063W9M2pe6pJw6HgEmwCr0KI3tiHQ8',
  authDomain: 'bdrin7-65818.firebaseapp.com',
  databaseURL: 'https://bdrin7-65818-default-rtdb.firebaseio.com',
  projectId: 'bdrin7-65818',
  storageBucket: 'bdrin7-65818.firebasestorage.app',
  messagingSenderId: '897321070066',
  appId: '1:897321070066:web:90a6b4cdbf719a94ed4f6b',
};

export const ADMIN_UID = 'yRuVfxXaAshw6bqIVV3lUiK1icX2';

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth(app);

export {
  ref,
  set,
  update,
  remove,
  onValue,
  get,
  query,
  orderByChild,
  equalTo,
  serverTimestamp,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updatePassword,
};
