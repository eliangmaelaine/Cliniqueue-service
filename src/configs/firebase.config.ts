import * as admin from 'firebase-admin';
import dotenv from 'dotenv';

dotenv.config();

const serviceAccountJSON = process.env.SERVICE_ACCOUNT_JSON;

let credential: admin.ServiceAccount | undefined;

if (serviceAccountJSON) {
  try {
    credential = JSON.parse(serviceAccountJSON);
  } catch (err) {
    console.error("Failed to parse SERVICE_ACCOUNT_JSON:", err);
  }
}

if (!admin.apps.length) {
  if (credential) {
    admin.initializeApp({
      credential: admin.credential.cert(credential),
      projectId: (credential as any).project_id,
    });
  } else {
    admin.initializeApp();
  }
}

const auth = admin.auth();
const db = admin.firestore();

export { admin, auth, db };
