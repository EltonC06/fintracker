import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth'; // Importe se for usar autenticação
import { getFirestore } from 'firebase/firestore';

// ATENÇÃO: Essas chaves são diferentes dos arquivos .json e .plist.
// Você pode encontrá-las nas Configurações do Projeto > Geral > Seus apps > App da Web
// Se não tiver um app da web, crie um rapidamente (ícone </>) apenas para pegar estas chaves.
const firebaseConfig = {
  apiKey: "AIzaSyCj6CzIPPJjdkZuXZDamjEd71NXzJjxxxY",
  authDomain: "fintracker-system.firebaseapp.com",
  projectId: "fintracker-system",
  storageBucket: "fintracker-system.firebasestorage.app",
  messagingSenderId: "1038271203363",
  appId: "1:1038271203363:web:f861ae34fe69ed5f00c996"
};

// Inicialize o Firebase
const app = initializeApp(firebaseConfig);

// Exporte os serviços que você vai usar
export const db = getFirestore(app);
export const auth = getAuth(app);