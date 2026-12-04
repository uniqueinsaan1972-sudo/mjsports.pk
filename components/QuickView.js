"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/CartContext";
import { useCatalog } from "@/components/CatalogContext";
import { fmt, img, images, productHref } from "@/lib/catalog";
import Icon from "@/components/Icons";

const Ctx = createContext(() => {});
export const useQuick = () => useContext(Ctx);

export function QuickViewProvider({ children }) {
  const [p, setP] = useState(null);
  const { addItem } = useCart();
  const { categories } = useCatalog();
  const [opts, setOpts] = useState({});
  const open = useCallback((prod) => {
    const d = {};
    (prod.variants || []).forEach((v) => v.options?.[0] && (d[v.name] = v.options[0]));
    if (prod.specs?.weights?.length) d.Weight = prod.specs.weights[0];
    setOpts(d); setP(prod);
  }, []);
  useEffect(() => {
    if (!p) return;
    const k = (e) => e.key === "Escape" && setP(null);
    document.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [p]);

  const groups = p ? [
    ...(p.specs?.weights?.length ? [{ name: "Weight", options: p.specs.weights }] : []),
    ...(p.variants || []),
  ] : [];

  return (
    <Ctx.Provider value={open}>
      {children}
      {p && (
        <div className="modal-bg" onClick={() => setP(null)} role="dialog" aria-modal="true" aria-label={`Quick view: ${p.name}`}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="ib modal-x" onClick={() => setP(null)} aria-label="Close"><Icon n="close" /></button>
            <div className="modal-img">{images(p)[0] && <img src={img(images(p)[0], 800)} alt={p.name} />}</div>
            <div className="modal-body">
              <span className="card-cat">{p.category}</span>
              <h3>{p.name}</h3>
              <div className="price">{p.old && <s>{fmt(p.old)}</s>}{fmt(p.price)}</div>
              {groups.map((g) => (
                <div className="vblock" key={g.name}>
                  <h5>{g.name}: <b>{opts[g.name]}</b></h5>
                  <div className="pill-row">
                    {g.options.map((o) => (
                      <button key={o} type="button" className={`pill ${opts[g.name] === o ? "on" : ""}`} onClick={() => setOpts({ ...opts, [g.name]: o })}>{o}</button>
                    ))}
                  </div>
                </div>
              ))}
              <button className="btn btn-dark" onClick={() => { addItem(p, 1, opts); setP(null); }}>Add to cart</button>
              <Link className="link-arrow" href={productHref(p, categories)} onClick={() => setP(null)}>Full details →</Link>
            </div>
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}
