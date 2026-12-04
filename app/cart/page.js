"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import { FooterFull, WhatsappFloat } from "@/components/Footer";
import { useCart } from "@/components/CartContext";
import { useCatalog } from "@/components/CatalogContext";
import { getCheckoutWhatsappLink } from "@/lib/whatsapp";
import { incrementCouponUsage } from "@/lib/firestoreCoupons";
import { fmt, img } from "@/lib/catalog";

export default function CartPage() {
  const { items, removeItem, updateQty, applyCoupon, coupon, subtotal, discount, deliveryFee, homeFee, freeShippingMin, deliveryMethod, setDeliveryMethod, total } = useCart();
  const { products } = useCatalog();
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");
  const inCart = new Set(items.map((i) => i.slug));
  const suggested = products.filter((p) => !inCart.has(p.slug)).sort((a, b) => Number(!!b.featured) - Number(!!a.featured)).slice(0, 4);

  async function apply() {
    if (!code.trim()) return setErr("Enter a coupon code");
    if (await applyCoupon(code)) { setErr(""); setCode(""); } else setErr("Invalid or expired coupon code");
  }
  const used = () => { if (coupon) incrementCouponUsage(coupon.code).catch(() => {}); };
  const checkout = getCheckoutWhatsappLink(items, { subtotal, discount, deliveryFee, deliveryMethod, total, coupon });
  const label = deliveryMethod === "pickup" ? "Confirm pickup order" : "Confirm home delivery order";

  return (
    <>
      <Navbar />
      <main className="wrap">
        <nav className="crumbs lt" aria-label="Breadcrumb" style={{ paddingTop: 18 }}><Link href="/">Home</Link><span>/</span><span>Cart</span></nav>
        <h1 style={{ marginTop: 14 }}>Your Cart</h1>

        {items.length === 0 ? (
          <div className="cart-empty">
            <div className="big" aria-hidden="true">0</div>
            <h2>Your cart is empty</h2>
            <p>Add a bat, shoes or kit and it will show up here, ready to order.</p>
            <Link href="/shop" className="btn btn-dark">Start shopping</Link>
          </div>
        ) : (
          <div className="cart">
            <section aria-label="Cart items">
              {items.map((it) => (
                <div className="line" key={it.key}>
                  <div className="line-img">{it.thumbnail ? <img src={img(it.thumbnail, 240)} alt={it.name} loading="lazy" /> : <div className="card-ph" style={{ fontSize: "2rem" }}>MJ</div>}</div>
                  <div>
                    <h4>{it.name}</h4>
                    {Object.keys(it.variants || {}).length > 0 && <div className="meta">{Object.entries(it.variants).map(([k, v]) => `${k}: ${v}`).join(" · ")}</div>}
                    <div className="line-row">
                      <div className="qty sm"><button aria-label="Decrease quantity" onClick={() => updateQty(it.key, it.qty - 1)}>−</button><span>{it.qty}</span><button aria-label="Increase quantity" onClick={() => updateQty(it.key, it.qty + 1)}>+</button></div>
                      <b className="mono" style={{ fontWeight: 500 }}>{fmt(it.price * it.qty)}</b>
                      <button className="rm" onClick={() => removeItem(it.key)}>Remove</button>
                    </div>
                  </div>
                </div>
              ))}
              <Link href="/shop" className="link-arrow" style={{ marginTop: 24 }}>← Continue shopping</Link>
            </section>

            <aside className="summary" aria-label="Order summary">
              <h3>Order summary</h3>
              <div style={{ display: "flex", gap: 8, marginBottom: 6 }}>
                <input className="inp" value={code} onChange={(e) => { setCode(e.target.value); setErr(""); }} placeholder="Coupon code" aria-label="Coupon code" />
                <button className="btn btn-line" onClick={apply}>Apply</button>
              </div>
              {err && <p style={{ color: "var(--danger)", fontSize: ".8rem" }}>{err}</p>}
              {coupon && <p style={{ color: "var(--ok)", fontSize: ".8rem" }}>✓ {coupon.code} applied</p>}
              <div style={{ margin: "18px 0 10px" }}>
                <label className={`opt ${deliveryMethod === "pickup" ? "on" : ""}`}><input type="radio" name="d" checked={deliveryMethod === "pickup"} onChange={() => setDeliveryMethod("pickup")} /><span><b>Pick up at our shop</b><small>Free · Kingra Mor, Sialkot</small></span></label>
                <label className={`opt ${deliveryMethod === "home" ? "on" : ""}`}><input type="radio" name="d" checked={deliveryMethod === "home"} onChange={() => setDeliveryMethod("home")} /><span><b>Home delivery</b><small>{fmt(homeFee)}{freeShippingMin > 0 ? ` · free above ${fmt(freeShippingMin)}` : ""} · dispatched in 24–48 hours</small></span></label>
              </div>
              <div className="sum-row"><span>Subtotal</span><span className="mono">{fmt(subtotal)}</span></div>
              {discount > 0 && <div className="sum-row" style={{ color: "var(--ok)" }}><span>Discount ({coupon.code})</span><span className="mono">−{fmt(discount)}</span></div>}
              <div className="sum-row"><span>Delivery</span><span className="mono">{deliveryFee ? fmt(deliveryFee) : "Free"}</span></div>
              <div className="sum-row total"><span>Total</span><span>{fmt(total)}</span></div>
              <a className="btn btn-wa btn-block" style={{ marginTop: 18 }} href={checkout} target="_blank" rel="noopener noreferrer" onClick={used}>{label} on WhatsApp</a>
              <p className="note" style={{ marginTop: 14 }}>Orders are confirmed via WhatsApp with advance payment — no Cash on Delivery. We send a video of your exact item before packing.</p>
            </aside>
          </div>
        )}

        {suggested.length > 0 && (
          <section className="sec" style={{ paddingTop: items.length ? 20 : 0 }}>
            <div className="sec-head"><h2 style={{ fontSize: "var(--t-h3)" }}>You may also like</h2></div>
            <div className="grid">{suggested.map((p) => <ProductCard key={p.id} product={p} />)}</div>
          </section>
        )}
      </main>
      {items.length > 0 && <div className="sticky-buy show"><span className="price">{fmt(total)}</span><a className="btn btn-wa" href={checkout} target="_blank" rel="noopener noreferrer" onClick={used}>{label}</a></div>}
      <FooterFull /><WhatsappFloat />
    </>
  );
}
