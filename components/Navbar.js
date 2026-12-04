"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import BrandMark, { Crown } from "@/components/BrandMark";
import Icon from "@/components/Icons";
import { useCart } from "@/components/CartContext";
import { useFavourites } from "@/components/FavouritesContext";
import { useCatalog } from "@/components/CatalogContext";
import { fmt, img, images, productHref } from "@/lib/catalog";
import { useSettings } from "@/components/SettingsContext";

const LINKS = [["Shop", "/shop"], ["About", "/about"], ["FAQ", "/faq"], ["Contact", "/contact"]];

export default function Navbar({ dark = false }) {
  const { count } = useCart();
  const st = useSettings();
  const { favourites } = useFavourites();
  const { products, categories } = useCatalog();
  const path = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setDrawer(false); setSearch(false); }, [path]);
  useEffect(() => {
    document.body.style.overflow = drawer || search ? "hidden" : "";
    const k = (e) => e.key === "Escape" && (setDrawer(false), setSearch(false));
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [drawer, search]);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t && !cat) return [];
    return products.filter((p) =>
      (!cat || p.category === cat) &&
      (!t || `${p.name} ${p.category} ${p.description || ""}`.toLowerCase().includes(t))
    ).slice(0, 6);
  }, [q, cat, products]);

  const closeSearch = () => { setSearch(false); setQ(""); setCat(""); };
  const submit = (e) => { e.preventDefault(); if (q.trim()) { closeSearch(); router.push(`/shop?q=${encodeURIComponent(q.trim())}`); } };

  return (
    <>
      {st.announcementOn && st.announcement && <div className="annc">{st.announcement}</div>}
      <header className={`hdr ${scrolled ? "scrolled" : ""} ${dark ? "on-dark" : ""}`}>
        <div className="wrap hdr-in">
          <div className="nav-pill"><BrandMark /><nav className="nav-links" aria-label="Primary">
            {LINKS.map(([l, h]) => <Link key={h} href={h} className={path.startsWith(h) ? "act" : ""}>{l}</Link>)}
          </nav></div>
          <div className="hdr-act">
            <button className="ib" aria-label="Search" onClick={() => setSearch(true)}><Icon n="search" /></button>
            <Link href="/favourites" className="ib" aria-label="Wishlist">
              <Icon n="heart" />{favourites.length > 0 && <span className="badge-n">{favourites.length}</span>}
            </Link>
            <Link href="/cart" className="ib" aria-label={`Cart, ${count} items`}>
              <Icon n="bag" />{count > 0 && <span className="badge-n">{count}</span>}
            </Link>
            <button className="ib burger" aria-label="Open menu" onClick={() => setDrawer(true)}><Icon n="menu" /></button>
          </div>
        </div>
      </header>

      <div className={`drawer-bg ${drawer ? "open" : ""}`} onClick={() => setDrawer(false)} />
      <aside className={`drawer ${drawer ? "open" : ""}`} aria-hidden={!drawer} aria-label="Menu">
        <div className="drawer-top"><Crown className="brand-crown" style={{ width: 34 }} /><button className="ib" onClick={() => setDrawer(false)} aria-label="Close menu"><Icon n="close" /></button></div>
        <nav>
          {LINKS.map(([l, h], i) => <Link key={h} href={h}>{l}<span>0{i + 1}</span></Link>)}
          <Link href="/favourites">Wishlist<span>♥</span></Link>
        </nav>
        <div className="drawer-foot">
          <b className="mono" style={{ color: "var(--accent)", fontSize: ".72rem", letterSpacing: ".14em" }}>CATEGORIES</b>
          <div className="chips" style={{ margin: 0 }}>{categories.map((c) => <Link key={c.slug} href={`/${c.slug}`} className="chip">{c.label}</Link>)}</div>
        </div>
      </aside>

      <div className={`search ${search ? "open" : ""}`} role="dialog" aria-modal="true" aria-label="Search" aria-hidden={!search}>
        <div className="search-in">
          <form className="search-bar" onSubmit={submit}>
            <Icon n="search" width="26" height="26" style={{ stroke: "var(--accent)", fill: "none", strokeWidth: 1.7 }} />
            <input autoFocus={search} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search bats, shoes, gloves…" aria-label="Search products" />
            <button type="button" className="ib" onClick={closeSearch} aria-label="Close search" style={{ color: "inherit" }}><Icon n="close" /></button>
          </form>
          <div className="chips">
            {categories.map((c) => <button key={c.slug} type="button" className={`chip ${cat === c.label ? "on" : ""}`} onClick={() => setCat(cat === c.label ? "" : c.label)}>{c.label}</button>)}
          </div>
          {(q.trim() || cat) && (results.length === 0
            ? <p className="empty-msg">No products found{q ? ` for “${q}”` : ""}. Try another word or browse a category.</p>
            : <>
                {results.map((p) => (
                  <Link key={p.id || p.slug} href={productHref(p, categories)} className="sr-item" onClick={closeSearch}>
                    {images(p)[0] ? <img src={img(images(p)[0], 160)} alt="" loading="lazy" /> : <div className="sr-ph" />}
                    <div><b>{p.name}</b><small>{p.category}</small></div>
                    <span className="mono">{fmt(p.price)}</span>
                  </Link>
                ))}
                {q.trim() && <Link href={`/shop?q=${encodeURIComponent(q.trim())}`} onClick={closeSearch} className="link-arrow" style={{ marginTop: 22 }}>View all results →</Link>}
              </>)}
        </div>
      </div>
    </>
  );
}
