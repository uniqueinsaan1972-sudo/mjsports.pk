// Editable from /admin → Settings (stored in Firestore: settings/site). These are the fallbacks.
export const DEFAULTS = {
  whatsapp: "923127538519",
  phone: "+92 312 7538519",
  address: "Kingra Mor, Sialkot, Pakistan",
  mapsUrl: "https://maps.app.goo.gl/PP4nqRD6gHyc4tvj9",
  facebook: "https://www.facebook.com/people/MJ-Sports/61554667569001/",
  tiktok: "https://www.tiktok.com/@mj.sports99",
  deliveryFee: 700,
  freeShippingMin: 0, // 0 = off
  announcementOn: false,
  announcement: "",
  heroLine1: "Built for the game.",
  heroLine2: "Made for champions.",
  heroText: "Premium cricket equipment, crafted with precision in Sialkot, Pakistan. Quality you can trust, performance you can feel.",
};
let current = DEFAULTS;
export const getSettings = () => current;
export const setRuntimeSettings = (s) => { current = { ...DEFAULTS, ...(s || {}) }; return current; };
