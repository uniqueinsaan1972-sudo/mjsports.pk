"use client";
import Link from "next/link";
import BrandMark from "@/components/BrandMark";
import Icon, { WaIcon } from "@/components/Icons";
import { useCatalog } from "@/components/CatalogContext";
import { getGeneralWhatsappLink } from "@/lib/whatsapp";
import { useSettings } from "@/components/SettingsContext";

export function FooterFull() {
  const { categories } = useCatalog();
  const st = useSettings();
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-grid">
          <div>
            <BrandMark />
            <p>Play Better. Perform Better.<br />Premium cricket gear crafted in Sialkot, Pakistan.</p>
            <div className="soc">
              <a href={st.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M13.5 21v-7.5h2.5l.5-3H13.5V8.5c0-.9.25-1.5 1.5-1.5h1.5V4.35C16.25 4.25 15.19 4 14 4c-2.5 0-4 1.5-4 4.5V10.5H7.5v3H10V21h3.5z"/></svg></a>
              <a href={st.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok"><svg viewBox="0 0 24 24"><path d="M16.5 3c.4 2 1.9 3.5 4 3.8v3c-1.5 0-2.9-.4-4-1.2v6.4c0 3.3-2.7 6-6 6s-6-2.7-6-6 2.7-6 6-6c.4 0 .8 0 1.2.1v3.1c-.4-.1-.8-.2-1.2-.2-1.7 0-3 1.3-3 3s1.3 3 3 3 3-1.3 3-3V3h3z"/></svg></a>
              <a href={getGeneralWhatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WaIcon /></a>
            </div>
          </div>
          <div><h5>Shop</h5><Link href="/shop">All Products</Link>{categories.slice(0, 5).map((c) => <Link key={c.slug} href={`/${c.slug}`}>{c.label}</Link>)}</div>
          <div><h5>Customer Support</h5><Link href="/faq">FAQ</Link><Link href="/contact">Contact Us</Link><Link href="/cart">Cart</Link><Link href="/favourites">Wishlist</Link></div>
          <div><h5>About</h5><Link href="/about">Our Story</Link><Link href="/about">Why MJ SPORTS</Link><a href={st.mapsUrl} target="_blank" rel="noopener noreferrer">Visit Our Shop</a></div>
          <div className="ftr-contact"><h5>Contact Us</h5>
            <a href={`tel:+${st.whatsapp.replace(/\D/g, "")}`}><Icon n="phone" /> {st.phone}</a>
            <a href={st.mapsUrl} target="_blank" rel="noopener noreferrer"><Icon n="pin" /> {st.address}</a>
          </div>
        </div>
        <div className="ftr-bot"><span>© {new Date().getFullYear()} MJ SPORTS. All rights reserved.</span><span>Sialkot · Pakistan</span></div>
      </div>
    </footer>
  );
}
export const FooterSimple = FooterFull;

export function WhatsappFloat() {
  useSettings();
  return <a href={getGeneralWhatsappLink()} target="_blank" rel="noopener noreferrer" className="wa-float" aria-label="Chat on WhatsApp"><WaIcon /></a>;
}
