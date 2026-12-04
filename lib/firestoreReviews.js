import { collection, addDoc, onSnapshot, query, where, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

/** Only reviews approved (approved === true) in the Firestore console are shown publicly. */
export function subscribeReviews(cb) {
  const q = query(collection(db, "reviews"), where("approved", "==", true));
  return onSnapshot(q, (snap) => {
    const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    list.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
    cb(list);
  }, () => cb([]));
}
export function addReview({ name, location, rating, text }) {
  return addDoc(collection(db, "reviews"), { name: name.trim().slice(0, 60), location: (location || "").trim().slice(0, 40), rating, text: text.trim().slice(0, 600), approved: false, createdAt: serverTimestamp() });
}
