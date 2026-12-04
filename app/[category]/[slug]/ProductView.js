"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import { FooterFull, WhatsappFloat } from "@/components/Footer";
import ProductDetailView from "@/components/ProductDetailView";
import ProductCard from "@/components/ProductCard";
import { useCatalog } from "@/components/CatalogContext";
import { getProductBySlug } from "@/lib/firestoreProducts";
import { plain } from "@/lib/catalog";

export default function ProductView({ slug, category, initial }) {
  const { products, categories } = useCatalog();
  const [product, setProduct] = useState(initial);
  const [loading, setLoading] = useState(initial === undefined);
  useEffect(() => {
    if (initial !== undefined) return;
    getProductBySlug(slug).then((p) => { setProduct(plain(p)); setLoading(false); }).catch(() => setLoading(false));
  }, [slug, initial]);
  // keep price/images live once the realtime catalogue arrives
  const live = products.find((p) => p.slug === slug);
  const p = live || product;
  if (!loading && !p) notFound();
  const cat = categories.find((c) => c.slug === category);
  const related = products.filter((x) => x.category === p?.category && x.slug !== slug).slice(0, 4);

  return (
    <>
      <Navbar />
      <main className="wrap">
        <nav className="crumbs lt" aria-label="Breadcrumb" style={{ padding: "18px 0 0" }}>
          <Link href="/">Home</Link><span>/</span><Link href={`/${category}`}>{cat?.label || p?.category || "Shop"}</Link><span>/</span><span>{p?.name || "…"}</span>
        </nav>
        {loading || !p ? <div className="pd"><div className="skel" style={{ aspectRatio: "1" }} /><div><div className="skel" style={{ height: 48, marginBottom: 20 }} /><div className="skel" style={{ height: 24, width: "40%" }} /></div></div>
          : <ProductDetailView key={p.slug} product={p} />}
        {related.length > 0 && (
          <section className="sec" style={{ paddingTop: 20 }}>
            <div className="sec-head"><h2 style={{ fontSize: "var(--t-h3)" }}>You may also like</h2></div>
            <div className="grid">{related.map((r) => <ProductCard key={r.slug} product={r} />)}</div>
          </section>
        )}
      </main>
      <FooterFull /><WhatsappFloat />
    </>
  );
}
