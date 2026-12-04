"use client";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { FooterFull, WhatsappFloat } from "@/components/Footer";
import ShopGrid from "@/components/ShopGrid";
import Reveal from "@/components/Reveal";
import { useCatalog } from "@/components/CatalogContext";
import { img, images, BAT_CUTOUT } from "@/lib/catalog";

// Editorial copy per category (descriptive only — no invented specs or claims).
const COPY = {
  bats: { h: "Cricket Bats", p: "Hand-finished in Sialkot, the home of cricket bat making. Check weight, handle and edge on every product page.", pts: ["Sialkot crafted", "Weights listed per bat", "Replacement guarantee"] },
  "sports-shoes": { h: "Sports Shoes", p: "Footwear for the crease and beyond. Pick your size and colour on each product page.", pts: ["Size & colour options", "Gallery views", "Ships from Sialkot"] },
  gloves: { h: "Gloves", p: "Batting and keeping gloves — choose your size and see every angle before you order.", pts: ["Size options", "Detailed galleries", "Replacement guarantee"] },
  "kit-bags": { h: "Kit Bags", p: "Carry your full kit to the ground in bags built for the cricket season.", pts: ["Match-day ready", "Real product photos", "Pakistan-wide delivery"] },
  caps: { h: "Caps", p: "Match and practice caps from MJ Sports.", pts: ["Everyday wear", "Real product photos", "Easy WhatsApp ordering"] },
  apparel: { h: "Sportswear", p: "Apparel for training and match days — check sizes and variations on each product page.", pts: ["Sizes & variations", "Real product photos", "Replacement guarantee"] },
};

export default function CategoryView({ slug }) {
  const { products, loading, categories } = useCatalog();
  const cat = categories.find((c) => c.slug === slug);
  const copy = COPY[slug] || { h: cat?.label || "Collection", p: "Browse this MJ Sports collection.", pts: [] };
  const list = products.filter((p) => p.category === cat?.label);
  const hero = list.map((p) => images(p)[0]).find(Boolean);
  const isBats = slug === "bats";

  if (!loading && categories.length && !cat) {
    return (<><Navbar /><main className="wrap" style={{ padding: "120px var(--pad)", textAlign: "center" }}><h1>Category not found</h1><p className="lede" style={{ margin: "16px auto 28px" }}>That collection doesn’t exist.</p><Link href="/shop" className="btn btn-dark">Browse all products</Link></main><FooterFull /></>);
  }
  return (
    <>
      <Navbar />
      <section className="phero">
        <div className="wrap split" style={{ gridTemplateColumns: undefined }}>
          <div>
            <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/shop">Shop</Link><span>/</span><span>{copy.h}</span></nav>
            <h1>{copy.h}</h1>
            <p>{copy.p}</p>
            {copy.pts.length > 0 && <div className="chips" style={{ marginTop: 22 }}>{copy.pts.map((t) => <span key={t} className="chip" style={{ cursor: "default" }}>{t}</span>)}</div>}
          </div>
          {(isBats || hero) && (
            <Reveal className="stage" style={{ maxHeight: 340, aspectRatio: "16/10" }}>
              {isBats ? <img src={img(hero || BAT_CUTOUT, 800)} alt="MJ Sports cricket bat" style={{ transform: "rotate(-14deg)" }} /> : <img src={img(hero, 800)} alt={`${copy.h} from MJ Sports`} style={{ transform: "none", width: "100%", height: "100%", objectFit: "cover", maxHeight: "none" }} />}
            </Reveal>
          )}
        </div>
      </section>
      <main><ShopGrid products={list} loading={loading} /></main>
      <FooterFull /><WhatsappFloat />
    </>
  );
}
