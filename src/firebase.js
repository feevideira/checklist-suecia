import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, onValue } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBM8s0JeWA082jvvTAm6l48VTEnPCDhioE",
  authDomain: "checklist-suecia.firebaseapp.com",
  databaseURL: "https://checklist-suecia-default-rtdb.firebaseio.com",
  projectId: "checklist-suecia",
  storageBucket: "checklist-suecia.firebasestorage.app",
  messagingSenderId: "948812894857",
  appId: "1:948812894857:web:9aeee2c3a5a5844b69ec58"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export function saveChecklist(checked) {
  set(ref(db, "checklist"), checked);
}

export function onChecklistChange(callback) {
  const unsub = onValue(ref(db, "checklist"), (snapshot) => {
    const data = snapshot.val();
    callback(data || {});
  });
  return unsub;
}
