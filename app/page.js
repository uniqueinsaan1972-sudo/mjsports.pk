"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Intro from "@/components/Intro";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icons";
import FaqList from "@/components/FaqList";
import Reviews from "@/components/Reviews";
import ProductCard, { CardSkeletons } from "@/components/ProductCard";
import { FooterFull, WhatsappFloat } from "@/components/Footer";
import { useCatalog } from "@/components/CatalogContext";
import { img, images, fmt } from "@/lib/catalog";
import { useSettings } from "@/components/SettingsContext";

const Arrow = (p) => <Icon n="arrow" width="16" height="16" style={{ stroke: "currentColor", fill: "none", strokeWidth: 2 }} {...p} />;
const FALLBACK = { bats: "cat-bat", gloves: "cat-gloves", "sports-shoes": "cat-shoes", apparel: "cat-kit", caps: "cat-cap" };
const ORDER = ["bats", "gloves", "sports-shoes", "apparel", "caps", "kit-bags"];

const TRUST = [
  ["gem", "Genuine Quality", "Replacement guarantee"],
  ["truck", "Delivered All Over Pakistan", "Dispatched in 24–48 hours"],
  ["trophy", "Built for Serious Players", "Crafted in Sialkot"],
  ["shield", "Free Shop Pickup", "Kingra Mor, Sialkot"],
];
const TI = {
  gem: <path d="M6 4h12l4 6-10 11L2 10l4-6Zm-4 6h20M9 4l3 17M15 4l-3 17" />,
  trophy: <path d="M8 4h8v6a4 4 0 0 1-8 0V4Zm0 2H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4M12 14v4m-4 3h8" />,
  hand: <path d="M12 21s-8-4.5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6.5-8 11-8 11Z" />,
  craft: <><circle cx="12" cy="9" r="5" /><path d="M9 13.5 7.5 21 12 18l4.5 3-1.5-7.5" /></>,
};
const Ic = ({ n }) => n in TI ? <svg viewBox="0 0 24 24" aria-hidden="true">{TI[n]}</svg> : <Icon n={n} />;

const WHY = [
  ["craft", "Sialkot Craftsmanship", "World-class quality"],
  ["shield", "Genuine Replacement", "Peace of mind"],
  ["hand", "Customer Trust", "10,000+ customers in Sialkot"],
  ["truck", "Nationwide Delivery", "Across Pakistan"],
];
const FAQS = [
  { q: "Is the shop genuine?", a: "Yes. MJ SPORTS is based at Kingra Mor, Sialkot, and every order ships with our genuine replacement guarantee. We also send a video of your exact item before packing." },
  { q: "What is the delivery time in Pakistan?", a: "Orders are dispatched from Sialkot within 24–48 hours. Home delivery is {fee} per order; shop pickup is free." },
  { q: "Can I return or exchange a product?", a: "Every order includes our replacement guarantee. Message us on WhatsApp with your order details and we’ll help." },
  { q: "Do you offer cash on delivery?", a: "No. COD payments pass through the courier and rarely reach us properly, so orders are confirmed with advance payment — with a video of your exact article before packing." },
];

export default function Home() {
  const { products, loading, categories } = useCatalog();
  const st = useSettings();
  const trust = TRUST.map((t, i) => (i === 3 && st.freeShippingMin > 0 ? ["shield", "Free Shipping", `On orders above ${fmt(st.freeShippingMin)}`] : t));
  const [stage, setStage] = useState("idle");

  useEffect(() => {
    const html = document.documentElement;
    if (html.classList.contains("no-intro") || matchMedia("(prefers-reduced-motion: reduce)").matches) { setStage("done"); return; }
    let started = false, t2;
    const start = () => { if (started) return; started = true; setStage("animating"); t2 = setTimeout(() => setStage("done"), 1350); };
    window.addEventListener("intro-animation-complete", start, { once: true });
    const fb = setTimeout(start, 4500);
    return () => { window.removeEventListener("intro-animation-complete", start); clearTimeout(fb); clearTimeout(t2); };
  }, []);

  const rank = (c) => (ORDER.indexOf(c.slug) + 1 || 99);
  const tiles = [...categories].sort((a, b) => rank(a) - rank(b)).slice(0, 5).map((c) => {
    const list = products.filter((p) => p.category === c.label);
    const real = images(list.find((p) => images(p)[0]) || {})[0];
    return { ...c, src: real ? img(real, 600) : FALLBACK[c.slug] ? `/images/${FALLBACK[c.slug]}.jpg` : null };
  });
  const picks = (products.some((p) => p.featured) ? products.filter((p) => p.featured) : products).slice(0, 5);

  return (
    <>
      <Intro />
      <Navbar />
      <main>
        {/* B · Hero */}
        <section className="hx">
          <div className={`hx-frame ${stage}`}>
            <div className="hx-media"><img src="/images/hero.jpg" alt="MJ SPORTS Boss Edition cricket bat in a floodlit stadium" width="1638" height="1196" fetchPriority="high" /></div>
            <span className="hx-mark" aria-hidden="true">MJ</span>
            <div className="hx-grid wrap">
              <div className="hx-copy">
                <span className="eyebrow hx-fade">MJ SPORTS</span>
                <h1 className="display">
                  <span className="hx-line"><span>{st.heroLine1}</span></span>
                  <span className="hx-line"><span className="gold">{st.heroLine2}</span></span>
                </h1>
                <p className="hx-fade">{st.heroText}</p>
                <div className="hx-cta hx-fade">
                  <Link href="/shop" className="btn btn-dark">Shop Now <Arrow /></Link>
                  <Link href="/shop" className="btn btn-line">Explore Products</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* C · Trust bar */}
        <div className="wrap tb-wrap"><div className="tb">
          {trust.map(([i, t, s]) => <div key={t}><span className="tb-i"><Ic n={i} /></span><div><b>{t}</b><small>{s}</small></div></div>)}
        </div></div>

        {/* D · Categories */}
        <section className="sec"><div className="wrap">
          <Reveal className="sec-head"><div><span className="eyebrow">Our Categories</span><h2>Shop by Category</h2></div><Link href="/shop" className="pill-link">View All Categories <Arrow /></Link></Reveal>
          <div className="cats5">
            {tiles.map((c, i) => (
              <Reveal key={c.slug} delay={i * 70}><Link href={`/${c.slug}`} className="c5">
                <span className="c5-img">{c.src ? <img src={c.src} alt="" loading="lazy" /> : <b className="c5-ph">{c.label[0]}</b>}</span>
                <span className="c5-lab">{c.label} <Arrow /></span>
              </Link></Reveal>))}
          </div>
        </div></section>

        {/* E · Best sellers */}
        <section className="sec" style={{ paddingTop: 0 }}><div className="wrap">
          <Reveal className="sec-head"><div><span className="eyebrow">Best Sellers</span><h2>Our Top Picks</h2></div><Link href="/shop" className="pill-link">View All Products <Arrow /></Link></Reveal>
          {!loading && picks.length === 0 ? <p className="lede">Products are on their way — check back soon.</p>
            : <div className="picks">{loading ? <CardSkeletons n={5} /> : picks.map((p, i) => <Reveal key={p.id} delay={i * 70}><ProductCard product={p} /></Reveal>)}</div>}
        </div></section>

        {/* F · Why MJ SPORTS */}
        <section className="why">
          <div className="why-img" style={{ backgroundImage: "url(/images/ball.jpg)" }} />
          <div className="wrap why-in">
            <Reveal className="why-copy">
              <h2 className="display">Why MJ SPORTS?</h2>
              <p>From Sialkot’s rich craftsmanship to our promise of quality, MJ SPORTS is your trusted partner in cricket.</p>
              <Link href="/about" className="btn btn-gold-line">Learn More <Arrow /></Link>
            </Reveal>
            <Reveal className="why-list">
              {WHY.map(([i, t, s]) => <div key={t}><span className="tb-i"><Ic n={i} /></span><div><b>{t}</b><small>{s}</small></div></div>)}
            </Reveal>
          </div>
        </section>

        {/* G · Reviews */}
        <Reviews />

        {/* H · Brand story */}
        <section className="wrap" style={{ paddingBottom: "clamp(40px,6vw,72px)" }}>
          <Reveal className="story">
            <div className="story-img"><img src="/images/warehouse.jpg" alt="MJ SPORTS warehouse in Sialkot" loading="lazy" width="1619" height="550" /></div>
            <div className="story-copy">
              <h2 className="display">From Sialkot, <span className="gold">with a guarantee.</span></h2>
              <p>MJ SPORTS is more than a brand — it’s a commitment to quality, performance and passion for cricket. Crafted in Sialkot, trusted across Pakistan.</p>
              <Link href="/about" className="btn btn-dark">Our Story <Arrow /></Link>
            </div>
          </Reveal>
        </section>

        {/* I + J · FAQ and final CTA */}
        <section className="wrap fc-sec"><div className="fc">
          <Reveal><span className="eyebrow">Frequently Asked Questions</span><h2 style={{ margin: "12px 0 20px" }}>Quick Answers</h2><FaqList items={FAQS} variant="cards" /></Reveal>
          <Reveal className="cta2">
            <img src="/images/cta-player.jpg" alt="" loading="lazy" />
            <div className="cta2-copy">
              <h2 className="display">Ready for your <span className="gold">next innings?</span></h2>
              <p>Shop premium cricket gear today and take your game to the next level.</p>
              <Link href="/shop" className="btn btn-gold">Shop Now <Arrow /></Link>
            </div>
          </Reveal>
        </div></section>
      </main>
      <FooterFull /><WhatsappFloat />
    </>
  );
}
