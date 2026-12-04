"use client";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { FooterFull, WhatsappFloat } from "@/components/Footer";
import ShopGrid from "@/components/ShopGrid";
import { useCatalog } from "@/components/CatalogContext";

export default function ShopClient() {
  const q = useSearchParams().get("q") || "";
  const { products, loading, categories } = useCatalog();
  return (
    <>
      <Navbar />
      <section className="phero"><div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Shop</span></nav>
        <h1>{q ? `Results for “${q}”` : "All Products"}</h1>
        <p>Bats, shoes, gloves, kit and apparel — straight from Sialkot.</p>
      </div></section>
      <main><ShopGrid key={q} products={products} loading={loading} categories={categories} initialQuery={q} /></main>
      <FooterFull /><WhatsappFloat />
    </>
  );
}
