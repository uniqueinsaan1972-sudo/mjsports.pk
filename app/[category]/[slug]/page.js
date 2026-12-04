import { getProductBySlug } from "@/lib/firestoreProducts";
import { plain, SITE, images } from "@/lib/catalog";
import { CATEGORIES } from "@/lib/products";
import ProductView from "./ProductView";

async function load(slug) {
  try {
    const p = await Promise.race([getProductBySlug(slug), new Promise((_, r) => setTimeout(() => r(new Error("timeout")), 4000))]);
    return { product: plain(p), ok: true };
  } catch { return { product: undefined, ok: false }; }
}

export async function generateMetadata({ params }) {
  const { category, slug } = await params;
  const { product } = await load(slug);
  if (!product) return { title: "Product", alternates: { canonical: `/${category}/${slug}` } };
  const desc = (product.description || `${product.name} from MJ Sports, Sialkot.`).slice(0, 155);
  const im = images(product)[0];
  return {
    title: product.name, description: desc,
    alternates: { canonical: `/${category}/${slug}` },
    openGraph: { title: product.name, description: desc, url: `${SITE}/${category}/${slug}`, images: im ? [{ url: im }] : undefined, type: "website" },
  };
}

export default async function Page({ params }) {
  const { category, slug } = await params;
  const { product } = await load(slug);
  const cat = CATEGORIES.find((c) => c.slug === category);
  let ld = null;
  if (product) {
    ld = [
      { "@context": "https://schema.org", "@type": "Product", name: product.name, description: product.description || undefined, image: images(product), brand: { "@type": "Brand", name: "MJ Sports" }, category: product.category,
        offers: { "@type": "Offer", url: `${SITE}/${category}/${slug}`, priceCurrency: "PKR", price: product.price, availability: product.inStock === false ? "https://schema.org/OutOfStock" : "https://schema.org/InStock", itemCondition: "https://schema.org/NewCondition" } },
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: cat?.label || product.category, item: `${SITE}/${category}` },
        { "@type": "ListItem", position: 3, name: product.name } ] },
    ];
  }
  return (
    <>
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}
      <ProductView slug={slug} category={category} initial={product || undefined} />
    </>
  );
}
