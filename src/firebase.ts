// firebase.ts
import admin from 'firebase-admin';
import serviceAccount from './serviceAccountKey.json';

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: 'https://SEU_PROJETO.firebaseio.com'
});

export const db = admin.firestore();
