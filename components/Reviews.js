"use client";
import { useEffect, useState } from "react";
import { subscribeReviews, addReview } from "@/lib/firestoreReviews";
import Icon from "@/components/Icons";

const Star = () => <svg viewBox="0 0 20 20" fill="currentColor"><path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z" /></svg>;
const initials = (n = "") => n.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("") || "MJ";

/** Real reviews only (Firestore `reviews`, approved === true). */
export default function Reviews() {
  const [list, setList] = useState([]);
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const [f, setF] = useState({ name: "", location: "", rating: 5, text: "" });
  const [state, setState] = useState("idle");
  useEffect(() => subscribeReviews(setList), []);
  useEffect(() => { if (list.length < 2 || open) return; const t = setInterval(() => setI((v) => (v + 1) % list.length), 6500); return () => clearInterval(t); }, [list.length, open]);

  async function submit(e) {
    e.preventDefault(); setState("busy");
    try { await addReview(f); setState("done"); setF({ name: "", location: "", rating: 5, text: "" }); } catch { setState("err"); }
  }
  const r = list[i % Math.max(list.length, 1)];
  return (
    <section className="sec revs-sec"><div className="wrap revs">
      <div className="revs-l">
        <span className="eyebrow">Customer Reviews</span>
        <h2>What Our Customers Say</h2>
        <button className="link-arrow" onClick={() => { setOpen(!open); setState("idle"); }}>{open ? "Close form" : "Write a review"}</button>
        <img className="revs-player" src="/images/player-bw.jpg" alt="" loading="lazy" />
      </div>
      <div className="revs-r">
        {open ? (
          <form className="form revs-form" onSubmit={submit}>
            {state === "done" ? <p className="note">Thank you! Your review will appear once our team approves it.</p> : <>
              <label>Your name<input className="inp" required maxLength={60} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" /></label>
              <label>City<input className="inp" maxLength={40} value={f.location} onChange={(e) => setF({ ...f, location: e.target.value })} /></label>
              <div className="starpick" role="radiogroup" aria-label="Rating">{[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} className={n <= f.rating ? "on" : ""} aria-label={`${n} stars`} onClick={() => setF({ ...f, rating: n })}>★</button>)}</div>
              <label>Your review<textarea className="inp" required maxLength={600} value={f.text} onChange={(e) => setF({ ...f, text: e.target.value })} /></label>
              <button className="btn btn-dark" disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Submit review"}</button>
              {state === "err" && <p style={{ color: "var(--danger)", fontSize: ".85rem" }}>Couldn’t send right now. Please try again.</p>}
            </>}
          </form>
        ) : list.length === 0 ? (
          <div className="rev-card empty"><p>No reviews yet — be the first to share your MJ SPORTS experience.</p></div>
        ) : (
          <div className="rev-card" key={r.id}>
            <span className="stars" aria-label={`${r.rating} out of 5`}>{Array.from({ length: Math.round(r.rating || 5) }).map((_, k) => <Star key={k} />)}</span>
            <q>{r.text}</q>
            <div className="rev-by"><span className="av">{initials(r.name)}</span><div><b>{r.name}</b>{r.location && <small>{r.location}</small>}</div>
              {list.length > 1 && <button className="rev-next" aria-label="Next review" onClick={() => setI((i + 1) % list.length)}><Icon n="arrow" width="16" height="16" style={{ stroke: "currentColor", fill: "none", strokeWidth: 2 }} /></button>}</div>
            {list.length > 1 && <div className="dots">{list.slice(0, 6).map((_, k) => <button key={k} className={k === i % list.length ? "on" : ""} aria-label={`Review ${k + 1}`} onClick={() => setI(k)} />)}</div>}
          </div>
        )}
      </div>
    </div></section>
  );
}
