"use client";
import { useEffect, useState } from "react";
import { useSettings } from "@/components/SettingsContext";
import { saveSettings } from "@/lib/firestoreSettings";
import { DEFAULTS } from "@/lib/siteSettings";

const input = { background: "var(--panel-1)", border: "1px solid var(--line)", color: "var(--off)", padding: "11px 13px", borderRadius: 8, fontSize: 13.5, fontFamily: "inherit", width: "100%" };
const label = { display: "grid", gap: 6, fontSize: 12.5, color: "var(--off)", opacity: 0.85 };
const box = { background: "var(--panel-2)", padding: 16, borderRadius: 8, marginBottom: 18, display: "grid", gap: 14 };
const h3 = { fontSize: 15, margin: 0, color: "var(--off)" };

function F({ k, l, hint, s, set, type = "text", area }) {
  const Tag = area ? "textarea" : "input";
  return (
    <label style={label}>{l}
      <Tag style={{ ...input, ...(area ? { minHeight: 84, resize: "vertical" } : {}) }} type={area ? undefined : type} value={s[k] ?? ""} onChange={(e) => set({ ...s, [k]: type === "number" ? e.target.value : e.target.value })} />
      {hint && <small style={{ opacity: 0.6 }}>{hint}</small>}
    </label>
  );
}

/** Edit WhatsApp, contact, delivery, social links, announcement bar and homepage hero text. */
export default function SettingsManager() {
  const live = useSettings();
  const [s, setS] = useState(live);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => setS(live), [live]);

  async function save(e) {
    e.preventDefault();
    const wa = String(s.whatsapp || "").replace(/\D/g, "");
    if (wa.length < 10) return setMsg("WhatsApp number must include the country code, e.g. 923001234567");
    setBusy(true); setMsg("");
    try {
      await saveSettings({
        ...s, whatsapp: wa,
        deliveryFee: Math.max(0, Number(s.deliveryFee) || 0),
        freeShippingMin: Math.max(0, Number(s.freeShippingMin) || 0),
        announcementOn: !!s.announcementOn,
      });
      setMsg("✓ Saved — the website updates instantly.");
    } catch (err) { setMsg("Could not save. Check Firestore rules for settings/site."); console.error(err); }
    setBusy(false);
  }

  return (
    <form onSubmit={save} style={{ maxWidth: 760 }}>
      <h2 style={{ fontSize: 22, marginBottom: 20, color: "var(--off)" }}>Website Settings</h2>

      <div style={box}>
        <h3 style={h3}>WhatsApp &amp; contact</h3>
        <F s={s} set={setS} k="whatsapp" l="WhatsApp number (with country code, digits only)" hint="Used by every order button, the floating chat button and cart checkout. Example: 923127538519" />
        <F s={s} set={setS} k="phone" l="Phone number shown on the site" />
        <F s={s} set={setS} k="address" l="Shop address" />
        <F s={s} set={setS} k="mapsUrl" l="Google Maps link" />
      </div>

      <div style={box}>
        <h3 style={h3}>Delivery</h3>
        <F s={s} set={setS} k="deliveryFee" type="number" l="Home delivery fee (PKR)" hint="Shop pickup is always free." />
        <F s={s} set={setS} k="freeShippingMin" type="number" l="Free home delivery above (PKR)" hint="0 = turned off. When set, the homepage trust bar shows “Free Shipping”." />
      </div>

      <div style={box}>
        <h3 style={h3}>Social links</h3>
        <F s={s} set={setS} k="facebook" l="Facebook page URL" />
        <F s={s} set={setS} k="tiktok" l="TikTok URL" />
      </div>

      <div style={box}>
        <h3 style={h3}>Announcement bar (top of every page)</h3>
        <label style={{ ...label, display: "flex", gap: 10, alignItems: "center" }}><input type="checkbox" checked={!!s.announcementOn} onChange={(e) => setS({ ...s, announcementOn: e.target.checked })} /> Show announcement bar</label>
        <F s={s} set={setS} k="announcement" l="Announcement text" hint="e.g. Eid sale — use code EID10 for 10% off" />
      </div>

      <div style={box}>
        <h3 style={h3}>Homepage hero</h3>
        <F s={s} set={setS} k="heroLine1" l="Headline — line 1" />
        <F s={s} set={setS} k="heroLine2" l="Headline — line 2 (gold)" />
        <F s={s} set={setS} k="heroText" l="Description" area />
      </div>

      <p style={{ fontSize: 12.5, opacity: 0.7, marginBottom: 14 }}>Coupons are managed in the Coupons tab — they now apply directly in the customer’s cart.</p>
      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        <button className="btn-primary" type="submit" disabled={busy}>{busy ? "Saving…" : "Save settings"}</button>
        <button type="button" className="btn-outline" onClick={() => setS({ ...DEFAULTS })}>Reset to defaults</button>
        {msg && <span style={{ fontSize: 13 }}>{msg}</span>}
      </div>
    </form>
  );
}
