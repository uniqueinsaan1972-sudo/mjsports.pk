"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icons";
import Accordion from "@/components/Accordion";
import ShoeHero from "@/components/ShoeHero";
import { useSettings } from "@/components/SettingsContext";
import { useCart } from "@/components/CartContext";
import { useFavourites } from "@/components/FavouritesContext";
import { getOrderWhatsappLink, getInquiryWhatsappLink } from "@/lib/whatsapp";
import { fmt, img, images, discountPct } from "@/lib/catalog";

const isColour = (name) => /colou?r/i.test(name);
const cssOk = (v) => typeof CSS !== "undefined" && CSS.supports("color", v);

function GenericDetail({ product }) {
  const st = useSettings();
  const { name, price = 0, old, description, specs, variants = [], category } = product;
  const imgs = images(product);
  const { addItem } = useCart();
  const { isFavourite, toggleFavourite } = useFavourites();
  const weights = specs?.weights?.length ? specs.weights : null;

  const [main, setMain] = useState(0);
  const [qty, setQty] = useState(1);
  const [zoom, setZoom] = useState(false);
  const [added, setAdded] = useState(false);
  const [sticky, setSticky] = useState(false);
  // first option of every variant is preselected so the cart always carries a real choice
  const [sel, setSel] = useState(() => {
    const d = {};
    if (weights) d.Weight = weights[0];
    variants.forEach((v) => v.options?.[0] && (d[v.name] = v.options[0]));
    return d;
  });
  const stage = useRef(null), imgEl = useRef(null), buyRef = useRef(null), gsapRef = useRef(null);

  const kind = /bat/i.test(category) ? "bat" : /shoe/i.test(category) ? "float" : "";
  const colourVar = variants.find((v) => isColour(v.name));
  const tint = colourVar && sel[colourVar.name] && cssOk(sel[colourVar.name]) ? `color-mix(in srgb, ${sel[colourVar.name]} 26%, #D8E1E1)` : undefined;

  useEffect(() => {
    let alive = true;
    import("gsap").then(({ gsap }) => { if (alive) gsapRef.current = gsap; });
    return () => { alive = false; };
  }, []);

  // soft float for footwear
  useEffect(() => {
    if (kind !== "float" || !imgEl.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tw; const t = setTimeout(() => { const g = gsapRef.current; if (g) tw = g.to(imgEl.current, { y: -8, duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: -1 }); }, 600);
    return () => { clearTimeout(t); tw?.kill(); };
  }, [kind, main]);

  // sticky mobile buy bar
  useEffect(() => {
    const el = buyRef.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { const s = !e.isIntersecting && e.boundingClientRect.top < 0; setSticky(s); document.body.classList.toggle("has-sticky", s); });
    io.observe(el);
    return () => { io.disconnect(); document.body.classList.remove("has-sticky"); };
  }, []);

  function pick(i) {
    if (i === main) return;
    const g = gsapRef.current, el = imgEl.current;
    if (!g || !el) return setMain(i);
    g.to(el, { opacity: 0, scale: .98, duration: .2, onComplete: () => { setMain(i); g.fromTo(el, { opacity: 0, scale: 1.02 }, { opacity: 1, scale: 1, duration: .45, ease: "power2.out" }); } });
  }
  function move(e) {
    const g = gsapRef.current, el = imgEl.current, st = stage.current;
    if (!g || !el || !st || matchMedia("(hover: none)").matches) return;
    const r = st.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    if (zoom) { g.to(el, { transformOrigin: `${(x + .5) * 100}% ${(y + .5) * 100}%`, duration: .2 }); return; }
    g.to(el, { rotateY: x * 8, rotateX: -y * 8, duration: .5, ease: "power2.out" });
  }
  function leave() { const g = gsapRef.current; if (g && imgEl.current && !zoom) g.to(imgEl.current, { rotateX: 0, rotateY: 0, duration: .6 }); }
  function toggleZoom() {
    const g = gsapRef.current, el = imgEl.current; const z = !zoom; setZoom(z);
    if (g && el) g.to(el, { scale: z ? 2 : 1, rotateX: 0, rotateY: 0, duration: .5, ease: "power3.out" });
  }
  function add() {
    addItem(product, qty, sel);
    setAdded(true); setTimeout(() => setAdded(false), 1600);
    const g = gsapRef.current; if (g && buyRef.current) g.fromTo(buyRef.current.querySelector(".btn"), { scale: .96 }, { scale: 1, duration: .5, ease: "elastic.out(1,.5)" });
  }

  const groups = [...(weights ? [{ name: "Weight", options: weights }] : []), ...variants];
  const off = discountPct(product), fav = isFavourite(product.id);
  const specRows = [
    ["Category", category], specs?.handle && specs.handle !== "-" && ["Handle", specs.handle], specs?.edge && specs.edge !== "-" && ["Edge", specs.edge],
    specs?.playerType && ["Player type", specs.playerType], weights && ["Weights", weights.join(", ")],
    ...variants.map((v) => [v.name, v.options.join(", ")]),
  ].filter(Boolean);

  return (
    <div className="pd">
      <div>
        <div ref={stage} className={`pd-stage ${kind} ${zoom ? "zoomed" : ""}`} style={tint ? { background: tint } : undefined} onMouseMove={move} onMouseLeave={leave} onClick={toggleZoom} role="img" aria-label={`${name} — click to zoom`}>
          {imgs[main] ? <img ref={imgEl} src={img(imgs[main], 1100)} alt={name} width="1100" height="1100" fetchPriority="high" draggable="false" /> : <div className="card-ph" style={{ fontSize: "6rem" }}>MJ</div>}
          {off > 0 && <span className="tag sale">−{off}%</span>}
        </div>
        {imgs.length > 1 && (
          <div className="pd-thumbs" role="list">
            {imgs.map((s, i) => <button key={i} className={`pd-thumb ${i === main ? "on" : ""}`} onClick={() => pick(i)} aria-label={`View image ${i + 1}`} role="listitem"><img src={img(s, 160)} alt="" loading="lazy" /></button>)}
          </div>
        )}
      </div>

      <div className="pd-info">
        <div><span className="eyebrow">{category}</span><h1 style={{ marginTop: 12 }}>{name}</h1></div>
        <div className="pd-price">{fmt(price)}{old > price && <s>{fmt(old)}</s>}{off > 0 && <span className="tag sale">Save {off}%</span>}</div>
        <span className="stock" style={product.inStock === false ? { color: "var(--danger)" } : undefined}>{product.inStock === false ? "Sold out" : "Available to order"}</span>
        {description && <p className="lede">{description}</p>}

        {groups.map((g) => (
          <div className="vblock" key={g.name}>
            <h5>{g.name}: <b>{sel[g.name]}</b></h5>
            <div className="pill-row">
              {g.options.map((o) => isColour(g.name) && cssOk(o)
                ? <button key={o} type="button" className={`swatch ${sel[g.name] === o ? "on" : ""}`} style={{ background: o }} aria-label={o} aria-pressed={sel[g.name] === o} onClick={() => setSel({ ...sel, [g.name]: o })} />
                : <button key={o} type="button" className={`pill ${sel[g.name] === o ? "on" : ""}`} aria-pressed={sel[g.name] === o} onClick={() => setSel({ ...sel, [g.name]: o })}>{o}</button>)}
            </div>
          </div>
        ))}

        <div className="buy" ref={buyRef}>
          <div className="qty"><button type="button" aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))}>−</button><span aria-live="polite">{qty}</span><button type="button" aria-label="Increase quantity" onClick={() => setQty(qty + 1)}>+</button></div>
          <button type="button" className="btn btn-dark" onClick={add} disabled={product.inStock === false}>{added ? "Added ✓" : "Add to cart"}</button>
          <button type="button" className={`ib wish`} style={{ position: "static", border: "1px solid var(--line)", borderRadius: 6, width: 48, height: 48 }} onClick={() => toggleFavourite(product.id)} aria-pressed={fav} aria-label={fav ? "Remove from wishlist" : "Add to wishlist"}><Icon n="heart" style={fav ? { fill: "var(--danger)", stroke: "var(--danger)" } : undefined} /></button>
        </div>
        <a className="btn btn-wa btn-block" href={getOrderWhatsappLink(product, { variants: sel, qty })} target="_blank" rel="noopener noreferrer">Order directly on WhatsApp</a>
        <a className="link-arrow" style={{ alignSelf: "flex-start" }} href={getInquiryWhatsappLink(product)} target="_blank" rel="noopener noreferrer">Ask a question about this product</a>

        <div className="specs" aria-label="Specifications">{specRows.map(([k, v]) => <div key={k}><span>{k}</span><b className="mono" style={{ fontWeight: 500, textAlign: "right" }}>{v}</b></div>)}</div>
        <Accordion items={[
          { q: "Delivery", a: `Pick up free from our shop in Sialkot, or choose home delivery for ${fmt(st.deliveryFee)} per order${st.freeShippingMin > 0 ? ` (free above ${fmt(st.freeShippingMin)})` : ""}. Orders are dispatched from Sialkot within 24–48 hours.` },
          { q: "Payment & confirmation", a: "We don’t offer Cash on Delivery. After you confirm and send advance payment, we record and send you a video of your exact article before packing." },
          { q: "Replacement guarantee", a: "Every MJ Sports order ships with our genuine replacement guarantee, anywhere in Pakistan." },
        ]} />
      </div>

      <div className={`sticky-buy ${sticky ? "show" : ""}`} aria-hidden={!sticky}>
        <span className="price">{fmt(price * qty)}</span>
        <button className="btn btn-dark" onClick={add} disabled={product.inStock === false} tabIndex={sticky ? 0 : -1}>{added ? "Added ✓" : "Add to cart"}</button>
      </div>
    </div>
  );
}

function ShoeDetail({ product }) {
  const st = useSettings();
  const { specs, variants = [], category } = product;
  const rows = [["Category", category], specs?.playerType && ["Player type", specs.playerType], ...variants.map((v) => [v.name, v.options.join(", ")])].filter(Boolean);
  return (
    <>
      <ShoeHero product={product} />
      <div className="sh-extra">
        <div className="specs" aria-label="Specifications">{rows.map(([k, v]) => <div key={k}><span>{k}</span><b className="mono" style={{ fontWeight: 500, textAlign: "right" }}>{v}</b></div>)}</div>
        <Accordion items={[
          { q: "Delivery", a: `Pick up free from our shop in Sialkot, or choose home delivery for ${fmt(st.deliveryFee)} per order${st.freeShippingMin > 0 ? ` (free above ${fmt(st.freeShippingMin)})` : ""}. Orders are dispatched from Sialkot within 24–48 hours.` },
          { q: "Payment & confirmation", a: "We don’t offer Cash on Delivery. After you confirm and send advance payment, we record and send you a video of your exact article before packing." },
          { q: "Replacement guarantee", a: "Every MJ Sports order ships with our genuine replacement guarantee, anywhere in Pakistan." },
        ]} />
      </div>
    </>
  );
}

export default function ProductDetailView({ product }) {
  return /shoe/i.test(product.category || "") ? <ShoeDetail product={product} /> : <GenericDetail product={product} />;
}
