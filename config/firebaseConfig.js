// src/firebaseConfig.js
import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

// 🚨 Reemplaza con tu configuración de Firebase (Firebase Console → Configuración del proyecto → General → Configuración de tu app web)
const firebaseConfig = {
  apiKey: "AIzaSyBJIYlouwi2LCQ0QLas7YP1oPxYtgWDHVQ",
  authDomain: "integradora2-d1d20.firebaseapp.com",
  projectId: "integradora2-d1d20",
  storageBucket: "integradora2-d1d20.firebasestorage.app",
  messagingSenderId: "142104466970",
  appId: "1:142104466970:web:4c2789fda8c9f78cbaa3a3",
  measurementId: "G-XT2JLD7N45"
};


const app = initializeApp(firebaseConfig);

const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export { app, auth };
