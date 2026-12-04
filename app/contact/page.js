"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Icon from "@/components/Icons";
import { FooterFull, WhatsappFloat } from "@/components/Footer";
import { useSettings } from "@/components/SettingsContext";

export default function ContactPage() {
  const st = useSettings();
  const WA = `https://wa.me/${st.whatsapp.replace(/\D/g, "")}`;
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  function submit(e) {
    e.preventDefault();
    window.open(`${WA}?text=${encodeURIComponent(`Hi MJ Sports! My name is ${name || "..."}.\n\n${message}`)}`, "_blank", "noopener,noreferrer");
  }
  return (
    <>
      <Navbar />
      <section className="phero"><div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Contact</span></nav>
        <h1>Get In Touch</h1><p>Questions about an order, sizing or bulk requests — we’re a message away.</p>
      </div></section>
      <main className="wrap contact">
        <div>
          <div className="cblock"><Icon n="chat" /><div><h4>WhatsApp</h4><a href={WA} target="_blank" rel="noopener noreferrer">{st.phone}</a></div></div>
          <div className="cblock"><Icon n="phone" /><div><h4>Call</h4><a href={`tel:+${st.whatsapp.replace(/\D/g, "")}`}>{st.phone}</a></div></div>
          <div className="cblock"><Icon n="pin" /><div><h4>Visit our shop</h4><p>{st.address}</p><a href={st.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-arrow" style={{ marginTop: 8 }}>Open in Google Maps</a></div></div>
          <p className="note" style={{ marginTop: 24 }}>We don’t offer Cash on Delivery — orders are confirmed with advance payment, and we send a video of your exact article before packing.</p>
        </div>
        <form className="form" onSubmit={submit}>
          <h3>Send us a message</h3>
          <label>Your name<input className="inp" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ali Raza" autoComplete="name" required /></label>
          <label>Message<textarea className="inp" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="How can we help?" required /></label>
          <button className="btn btn-wa" type="submit">Send via WhatsApp</button>
          <p style={{ fontSize: ".78rem", color: "var(--text-2)" }}>This opens WhatsApp with your message ready to send.</p>
        </form>
      </main>
      <FooterFull /><WhatsappFloat />
    </>
  );
}
