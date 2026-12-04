"use client";
import Link from "next/link";
import Icon from "@/components/Icons";
import { useFavourites } from "@/components/FavouritesContext";
import { useCatalog } from "@/components/CatalogContext";
import { useCart } from "@/components/CartContext";
import { useQuick } from "@/components/QuickView";
import { fmt, img, images, productHref, discountPct } from "@/lib/catalog";

export default function ProductCard({ product, priority = false }) {
  const { isFavourite, toggleFavourite } = useFavourites();
  const { categories } = useCatalog();
  const { addItem } = useCart();
  const quick = useQuick();
  const imgs = images(product);
  const off = discountPct(product);
  const fav = isFavourite(product.id);
  const needsChoice = (product.variants?.length || 0) > 0 || (product.specs?.weights?.length || 0) > 0;
  const out = product.inStock === false;
  return (
    <article className="card pc">
      <div className="card-img">
        <Link href={productHref(product, categories)} aria-label={product.name} className="pc-link">
          {imgs[0] ? <img src={img(imgs[0], 600)} alt={product.name} loading={priority ? "eager" : "lazy"} width="600" height="660" decoding="async" /> : <div className="card-ph">MJ</div>}
          {imgs[1] && <img className="alt" src={img(imgs[1], 600)} alt="" loading="lazy" width="600" height="660" />}
        </Link>
        {off > 0 && <span className="tag sale">−{off}%</span>}
        <button className={`wish ${fav ? "on" : ""}`} onClick={() => toggleFavourite(product.id)} aria-pressed={fav} aria-label={fav ? "Remove from wishlist" : "Add to wishlist"}><Icon n="heart" /></button>
      </div>
      <div className="card-info">
        <Link href={productHref(product, categories)}><h4>{product.name}</h4></Link>
        <div className="price"><b>{fmt(product.price)}</b>{product.old > product.price && <s>{fmt(product.old)}</s>}</div>
        <button className="pc-add" disabled={out} onClick={() => (needsChoice ? quick(product) : addItem(product, 1, {}))}>
          {out ? "Sold out" : needsChoice ? "Choose options" : "Add to Cart"} <Icon n="bag" width="16" height="16" />
        </button>
        <span className={`pc-stock ${out ? "out" : ""}`}>{out ? "Sold out" : "Available to order"}</span>
      </div>
    </article>
  );
}

export function CardSkeletons({ n = 4 }) {
  return Array.from({ length: n }).map((_, i) => (
    <div key={i}><div className="skel" style={{ aspectRatio: "1/1.1", borderRadius: 16 }} /><div className="skel" style={{ height: 14, margin: "14px 0 8px", width: "70%" }} /><div className="skel" style={{ height: 16, width: "40%" }} /></div>
  ));
}
