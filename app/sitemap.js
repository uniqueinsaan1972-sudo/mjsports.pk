import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { CATEGORIES } from "@/lib/products";
import { SITE, catSlug } from "@/lib/catalog";

export const revalidate = 3600;
export default async function sitemap() {
  const now = new Date();
  const pages = ["", "/shop", "/about", "/faq", "/contact"].map((p) => ({ url: SITE + p, lastModified: now, changeFrequency: p ? "monthly" : "weekly", priority: p ? 0.7 : 1 }));
  const cats = CATEGORIES.filter((c) => c.visible).map((c) => ({ url: `${SITE}/${c.slug}`, lastModified: now, changeFrequency: "weekly", priority: 0.8 }));
  let prods = [];
  try {
    const snap = await Promise.race([getDocs(collection(db, "products")), new Promise((_, r) => setTimeout(() => r(), 4000))]);
    prods = snap.docs.map((d) => d.data()).filter((p) => p.slug).map((p) => ({ url: `${SITE}/${catSlug(p.category)}/${p.slug}`, lastModified: now, changeFrequency: "weekly", priority: 0.6 }));
  } catch {}
  return [...pages, ...cats, ...prods];
}
