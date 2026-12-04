import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

export function subscribeSettings(cb) {
  return onSnapshot(doc(db, "settings", "site"), (s) => cb(s.exists() ? s.data() : {}), () => cb({}));
}
export function saveSettings(data) {
  return setDoc(doc(db, "settings", "site"), data, { merge: true });
}
