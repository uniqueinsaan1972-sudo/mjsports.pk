"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icons";
import { useCart } from "@/components/CartContext";
import { useFavourites } from "@/components/FavouritesContext";
import { fmt, img, images, discountPct } from "@/lib/catalog";

const isColour = (n) => /colou?r/i.test(n);
const cssOk = (v) => typeof CSS !== "undefined" && CSS.supports("color", v);
const reduced = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Shoe product hero — pattern from sneaker-product-hero, wired to real product data.
 *  Colour options come from the product's "Colour" variant; colour i shows images[i] when it exists. */
export default function ShoeHero({ product }) {
  const { name, price = 0, old, description, category, variants = [] } = product;
  const imgs = images(product);
  const colourVar = variants.find((v) => isColour(v.name));
  const sizeVar = variants.find((v) => /size/i.test(v.name));
  const others = variants.filter((v) => v !== colourVar && v !== sizeVar);
  const colours = colourVar?.options?.length ? colourVar.options : [name];
  const sizes = sizeVar?.options || [];

  const { addItem } = useCart();
  const { isFavourite, toggleFavourite } = useFavourites();
  const [ci, setCi] = useState(0);
  const [mi, setMi] = useState(0);
  const [size, setSize] = useState(sizes[0] || "");
  const [oth, setOth] = useState(() => Object.fromEntries(others.map((v) => [v.name, v.options?.[0]])));
  const [cart, setCart] = useState("idle");
  const [more, setMore] = useState(false);
  const [likeMsg, setLikeMsg] = useState("");
  const root = useRef(null), tilt = useRef(null), float = useRef(null), imgEl = useRef(null), word = useRef(null), pill = useRef(null), gs = useRef(null);
  const tint = (i) => (cssOk(colours[i]) ? colours[i] : "#C5A45A");
  const fav = isFavourite(product.id);
  const off = discountPct(product);

  useEffect(() => {
    let tl, alive = true, cleanup;
    import("gsap").then(({ gsap }) => {
      if (!alive) return; gs.current = gsap;
      if (reduced()) return;
      tl = gsap.timeline({ repeat: -1, yoyo: true, defaults: { duration: 2.6, ease: "sine.inOut" } });
      if (float.current) tl.to(float.current, { y: "-1.6%" });
      if (matchMedia("(pointer: fine)").matches && tilt.current && root.current) {
        const t = tilt.current, r = root.current;
        gsap.set(t, { transformPerspective: 1100 });
        const ry = gsap.quickTo(t, "rotationY", { duration: .8, ease: "power3.out" }), rx = gsap.quickTo(t, "rotationX", { duration: .8, ease: "power3.out" });
        const mv = (e) => { const b = r.getBoundingClientRect(), nx = ((e.clientX - b.left) / b.width) * 2 - 1, ny = ((e.clientY - b.top) / b.height) * 2 - 1; ry(nx * 12); rx(-ny * 7); r.style.setProperty("--mx", nx * 8 + "%"); r.style.setProperty("--my", ny * 6 + "%"); };
        const lv = () => { ry(0); rx(0); r.style.setProperty("--mx", "0%"); r.style.setProperty("--my", "0%"); };
        r.addEventListener("pointermove", mv); r.addEventListener("pointerleave", lv);
        cleanup = () => { r.removeEventListener("pointermove", mv); r.removeEventListener("pointerleave", lv); };
      }
    });
    return () => { alive = false; tl?.kill(); cleanup?.(); };
  }, []);

  // swap the shoe: old lifts out the top, new rises from below; word behind slides by
  function show(nextImg, nextColour) {
    const g = gs.current, el = imgEl.current, w = word.current;
    const apply = () => { setMi(nextImg); if (nextColour !== undefined) setCi(nextColour); };
    if (!g || !el || reduced()) return apply();
    g.killTweensOf([el, w]);
    g.to(el, { yPercent: -120, rotation: -7, autoAlpha: 0, duration: .4, ease: "power2.in", onComplete: () => {
      apply(); g.fromTo(el, { yPercent: 120, rotation: 9, autoAlpha: 0 }, { yPercent: 0, rotation: 0, autoAlpha: 1, duration: .7, ease: "back.out(1.3)" }); } });
    if (w && nextColour !== undefined) g.fromTo(w, { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: .9, ease: "power3.out", delay: .35 });
  }
  const pickColour = (i) => { if (i === ci) return; show(imgs[i] ? i : mi, i); };
  const pickThumb = (i) => i !== mi && show(i);

  function add() {
    if (cart !== "idle") return;
    const sel = { ...oth };
    if (sizeVar && size) sel[sizeVar.name] = size;
    if (colourVar) sel[colourVar.name] = colours[ci];
    addItem(product, 1, sel);
    setCart("done"); setTimeout(() => setCart("idle"), 1800);
  }
  function like() {
    toggleFavourite(product.id);
    setLikeMsg(fav ? "Removed from favourites" : "Saved to favourites");
    const g = gs.current, p = pill.current; if (g && p && !reduced()) {
      g.killTweensOf(p);
      g.timeline().fromTo(p, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: .35, ease: "back.out(2)" }).to(p, { autoAlpha: 0, y: -10, duration: .4 }, "+=1.1");
    }
  }

  return (
    <section ref={root} className="sh" aria-label={name}>
      {colours.map((c, i) => <span key={i} className={`sh-bg ${i === ci ? "on" : ""}`} style={{ "--t": tint(i) }} aria-hidden="true" />)}

      <div className="sh-info">
        <span className="eyebrow">{category}</span>
        <h1>{name}</h1>
        {description && <><p className={more ? "" : "clamp"}>{description}</p><button type="button" className="sh-more link-arrow" onClick={() => setMore(!more)}>{more ? "Show less" : "Read more"}</button></>}
        {imgs.length > 1 && <div className="sh-thumbs">{imgs.map((s, i) => <button key={i} className={`sh-thumb ${i === mi ? "on" : ""}`} onClick={() => pickThumb(i)} aria-label={`View photo ${i + 1}`}><img src={img(s, 160)} alt="" loading="lazy" /></button>)}</div>}
      </div>

      <div className="sh-stage">
        <span className="sh-word" ref={word} style={{ "--t": tint(ci) }} aria-hidden="true">{colourVar ? colours[ci] : "MJ"}</span>
        <span className="sh-floor" />
        <div className="sh-float" ref={float}><div className="sh-tilt" ref={tilt}>
          {imgs[mi] ? <img ref={imgEl} className="sh-img" src={img(imgs[mi], 1100)} alt={`${name}${colourVar ? " in " + colours[ci] : ""}`} draggable="false" fetchPriority="high" /> : <span className="card-ph" style={{ fontSize: "6rem" }}>MJ</span>}
        </div></div>
        <span className="sh-hint">Move your cursor to tilt</span>
      </div>

      <div className="sh-buy">
        {sizes.length > 0 && <><span className="lab">Size</span><div className="sh-sizes" role="group" aria-label="Size">{sizes.map((s) => <button key={s} className={`sh-size ${size === s ? "on" : ""}`} aria-pressed={size === s} onClick={() => setSize(s)}>{s}</button>)}</div></>}
        <span className="stock" style={{ marginTop: 14, color: product.inStock === false ? "var(--danger)" : undefined }}>{product.inStock === false ? "Sold out" : "Available to order"}</span>
        <div className="sh-row"><span className="lab">Price</span><span className="sh-price">{old > price && <s>{fmt(old)}</s>}{fmt(price)}{off > 0 && <span className="tag sale" style={{ position: "static", marginLeft: 8 }}>−{off}%</span>}</span></div>
        {others.map((v) => <div key={v.name} style={{ marginTop: 22 }}><span className="lab">{v.name}</span><div className="sh-sizes">{v.options.map((o) => <button key={o} className={`sh-size ${oth[v.name] === o ? "on" : ""}`} style={{ borderRadius: 22, padding: "0 14px" }} onClick={() => setOth({ ...oth, [v.name]: o })}>{o}</button>)}</div></div>)}
        {colourVar && <><span className="lab" style={{ marginTop: 22 }}>Colour · {colours[ci]}</span>
          <div className="sh-sw" role="group" aria-label="Colour">{colours.map((c, i) => cssOk(c)
            ? <button key={c} className={`sh-swatch ${i === ci ? "on" : ""}`} style={{ "--sw": c }} aria-label={c} aria-pressed={i === ci} onClick={() => pickColour(i)} />
            : <button key={c} className={`sh-size ${i === ci ? "on" : ""}`} style={{ borderRadius: 22, padding: "0 14px" }} aria-pressed={i === ci} onClick={() => pickColour(i)}>{c}</button>)}</div></>}
        <div className="sh-act">
          <button className={`sh-cta ${cart}`} onClick={add} disabled={product.inStock === false} aria-live="polite">{cart === "done" ? "ADDED ✓" : product.inStock === false ? "SOLD OUT" : "ADD TO CART"}</button>
          <button className="ib" style={{ border: "1px solid var(--line)", borderRadius: 6, width: 50, height: 50 }} onClick={like} aria-pressed={fav} aria-label={fav ? "Remove from wishlist" : "Add to wishlist"}><Icon n="heart" style={fav ? { fill: "var(--danger)", stroke: "var(--danger)" } : undefined} /></button>
          <span className="sh-pill" ref={pill} role="status">{likeMsg}</span>
        </div>
      </div>
    </section>
  );
}
