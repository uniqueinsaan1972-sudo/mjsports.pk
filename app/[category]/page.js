import { CATEGORIES } from "@/lib/products";
import CategoryView from "./CategoryView";

export async function generateMetadata({ params }) {
  const { category } = await params;
  const c = CATEGORIES.find((x) => x.slug === category);
  const label = c?.label || category.replace(/-/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());
  return {
    title: `${label} — Buy Online in Pakistan`,
    description: `Shop ${label.toLowerCase()} from MJ Sports, crafted in Sialkot, Pakistan. Genuine replacement guarantee.`,
    alternates: { canonical: `/${category}` },
  };
}
export default async function Page({ params }) {
  const { category } = await params;
  return <CategoryView slug={category} />;
}
