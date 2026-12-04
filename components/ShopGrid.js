"use client";
import { useMemo, useState } from "react";
import Icon from "@/components/Icons";
import ProductCard, { CardSkeletons } from "@/components/ProductCard";
import { sizeOptions } from "@/lib/catalog";

const PAGE = 12;
const SORTS = [["new", "Newest"], ["low", "Price: low to high"], ["high", "Price: high to low"], ["name", "Name A–Z"], ["off", "Biggest discount"]];

export default function ShopGrid({ products, loading, categories = null, initialQuery = "", emptyHref = "/shop" }) {
  const [q, setQ] = useState(initialQuery);
  const [sort, setSort] = useState("new");
  const [cats, setCats] = useState([]);
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [sale, setSale] = useState(false);
  const [sizes, setSizes] = useState([]);
  const [shown, setShown] = useState(PAGE);
  const [open, setOpen] = useState(false);

  const allSizes = useMemo(() => [...new Set(products.flatMap(sizeOptions))], [products]);
  const hasStockData = products.some((p) => p.inStock === false);
  const [inOnly, setInOnly] = useState(false);

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    let r = products.filter((p) =>
      (!t || `${p.name} ${p.category} ${p.description || ""}`.toLowerCase().includes(t)) &&
      (!cats.length || cats.includes(p.category)) &&
      (!min || p.price >= Number(min)) && (!max || p.price <= Number(max)) &&
      (!sale || p.old > p.price) && (!inOnly || p.inStock !== false) &&
      (!sizes.length || sizeOptions(p).some((s) => sizes.includes(s)))
    );
    const by = { low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, name: (a, b) => a.name.localeCompare(b.name), off: (a, b) => (b.old ? b.old - b.price : 0) - (a.old ? a.old - a.price : 0) };
    return by[sort] ? [...r].sort(by[sort]) : r;
  }, [products, q, cats, min, max, sale, sizes, sort, inOnly]);

  const tog = (arr, set, v) => { set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]); setShown(PAGE); };
  const reset = () => { setQ(""); setCats([]); setMin(""); setMax(""); setSale(false); setSizes([]); setInOnly(false); setShown(PAGE); };
  const active = q || cats.length || min || max || sale || sizes.length || inOnly;

  return (
    <>
      <div className="toolbar">
        <div className="wrap">
          <span className="count mono" aria-live="polite">{loading ? "LOADING…" : `${list.length} PRODUCT${list.length === 1 ? "" : "S"}`}</span>
          <button className="btn btn-line f-toggle" style={{ minHeight: 44 }} onClick={() => setOpen(!open)} aria-expanded={open}><Icon n="filter" width="18" height="18" style={{ stroke: "currentColor", fill: "none", strokeWidth: 1.8 }} /> Filters</button>
          <select className="sel" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">{SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        </div>
      </div>
      <div className="wrap shop-layout">
        <aside className={`filters ${open ? "open" : ""}`} aria-label="Filters">
          <div className="fgroup"><h5>Search</h5><input className="inp" value={q} onChange={(e) => { setQ(e.target.value); setShown(PAGE); }} placeholder="Search products" aria-label="Search within results" /></div>
          {categories && <div className="fgroup"><h5>Category</h5>{categories.map((c) => <label key={c.slug} className="fopt"><input type="checkbox" checked={cats.includes(c.label)} onChange={() => tog(cats, setCats, c.label)} />{c.label}</label>)}</div>}
          <div className="fgroup"><h5>Price (Rs)</h5><div className="prange"><input className="inp" inputMode="numeric" placeholder="Min" value={min} onChange={(e) => setMin(e.target.value.replace(/\D/g, ""))} aria-label="Minimum price" /><input className="inp" inputMode="numeric" placeholder="Max" value={max} onChange={(e) => setMax(e.target.value.replace(/\D/g, ""))} aria-label="Maximum price" /></div></div>
          {allSizes.length > 0 && <div className="fgroup"><h5>Size</h5><div className="pill-row">{allSizes.map((s) => <button type="button" key={s} className={`pill ${sizes.includes(s) ? "on" : ""}`} onClick={() => tog(sizes, setSizes, s)}>{s}</button>)}</div></div>}
          <div className="fgroup"><h5>Offers</h5><label className="fopt"><input type="checkbox" checked={sale} onChange={(e) => { setSale(e.target.checked); setShown(PAGE); }} />On sale</label>{hasStockData && <label className="fopt"><input type="checkbox" checked={inOnly} onChange={(e) => setInOnly(e.target.checked)} />In stock only</label>}</div>
          {active && <button className="link-arrow" style={{ marginTop: 16, background: "none", border: 0, borderBottom: "1px solid" }} onClick={reset}>Clear all</button>}
        </aside>
        <div>
          {loading ? <div className="grid"><CardSkeletons n={8} /></div>
            : list.length === 0 ? <div className="nores"><h3 style={{ marginBottom: 10 }}>Nothing here yet</h3><p>No products match these filters.</p>{active && <button className="btn btn-dark" style={{ marginTop: 22 }} onClick={reset}>Clear filters</button>}</div>
            : <>
                <div className="grid">{list.slice(0, shown).map((p, i) => <ProductCard key={p.id || p.slug} product={p} priority={i < 4} />)}</div>
                {shown < list.length && <div className="more"><button className="btn btn-line" onClick={() => setShown(shown + PAGE)}>Load more ({list.length - shown})</button></div>}
              </>}
        </div>
      </div>
    </>
  );
}
