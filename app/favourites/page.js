"use client";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import ProductCard, { CardSkeletons } from "@/components/ProductCard";
import { FooterFull, WhatsappFloat } from "@/components/Footer";
import { useFavourites } from "@/components/FavouritesContext";
import { useCatalog } from "@/components/CatalogContext";

export default function FavouritesPage() {
  const { favourites } = useFavourites();
  const { products, loading } = useCatalog();
  const list = products.filter((p) => favourites.includes(p.id));
  return (
    <>
      <Navbar />
      <section className="phero"><div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Wishlist</span></nav>
        <h1>Your Wishlist</h1><p>Saved on this device.</p>
      </div></section>
      <main className="wrap" style={{ padding: "clamp(32px,5vw,64px) var(--pad) 80px" }}>
        {loading ? <div className="grid"><CardSkeletons n={4} /></div>
          : list.length === 0 ? <div className="cart-empty" style={{ paddingTop: 20 }}><div className="big" aria-hidden="true">♡</div><h2>Nothing saved yet</h2><p>Tap the heart on any product to keep it here.</p><Link href="/shop" className="btn btn-dark">Browse products</Link></div>
          : <div className="grid">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>}
      </main>
      <FooterFull /><WhatsappFloat />
    </>
  );
}
