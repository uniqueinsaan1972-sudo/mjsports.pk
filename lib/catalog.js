import { CATEGORIES as BASE } from "@/lib/products";

export const SITE = "https://www.mjsports.pk";
export const FACEBOOK_URL = "https://www.facebook.com/people/MJ-Sports/61554667569001/";
export const TIKTOK_URL = "https://www.tiktok.com/@mj.sports99";
export const MAPS_URL = "https://maps.app.goo.gl/PP4nqRD6gHyc4tvj9";
export const PHONE = "+92 312 7538519";
export const BAT_CUTOUT = "https://res.cloudinary.com/jt3vstt9/image/upload/v1786708265/bat_cutout4__1_-removebg-preview_nazehl.png";

export const slugify = (t = "") => t.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
export const fmt = (n) => `PKR ${Number(n || 0).toLocaleString("en-US")}`;

/** Cloudinary on-the-fly optimisation (f_auto, q_auto, width). Non-Cloudinary URLs pass through. */
export function img(url, w = 640) {
  if (!url || !url.includes("res.cloudinary.com") || !url.includes("/upload/")) return url || "";
  if (/\/upload\/[^/]*(f_auto|q_auto|w_)/.test(url)) return url;
  return url.replace("/upload/", `/upload/f_auto,q_auto,w_${w},c_limit/`);
}

export const baseCategories = BASE.filter((c) => c.visible);

export function buildCategories(custom = []) {
  const list = baseCategories.map((c) => ({ slug: c.slug, label: c.label }));
  custom.forEach((name) => {
    const slug = slugify(name);
    if (!list.some((c) => c.slug === slug || c.label === name)) list.push({ slug, label: name });
  });
  return list;
}

export function catSlug(label, cats) {
  const hit = (cats || [...BASE]).find((c) => c.label === label);
  return hit ? hit.slug : slugify(label || "shop");
}
export const productHref = (p, cats) => `/${catSlug(p.category, cats)}/${p.slug}`;
export const images = (p) => (p?.images?.length ? p.images : p?.thumbnail ? [p.thumbnail] : []);
export const discountPct = (p) => (p?.old && p.old > p.price ? Math.round((1 - p.price / p.old) * 100) : 0);

/** Size-like options a product offers (variant named *size* or bat weights). */
export function sizeOptions(p) {
  const out = [];
  (p.variants || []).forEach((v) => /size/i.test(v.name) && out.push(...(v.options || [])));
  return out;
}

export function plain(p) {
  if (!p) return p;
  const { createdAt, ...rest } = p;
  return JSON.parse(JSON.stringify(rest));
}
