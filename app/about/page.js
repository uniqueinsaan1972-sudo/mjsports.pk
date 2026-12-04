import Link from "next/link";
import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import { FooterFull, WhatsappFloat } from "@/components/Footer";
import { MapsLink } from "@/components/SiteLinks";
import { BAT_CUTOUT, img } from "@/lib/catalog";

export const metadata = { title: "Our Story — Crafted in Sialkot", description: "MJ Sports was founded in 2024 in Sialkot, Pakistan by Muhammad Javed. Genuine quality, backed by a real replacement guarantee.", alternates: { canonical: "/about" } };

export default function About() {
  return (
    <>
      <Navbar />
      <section className="phero"><div className="wrap split">
        <div>
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Our story</span></nav>
          <h1>The MJ Sports Story</h1><p>Sialkot crafted · Trusted worldwide</p>
        </div>
        <div className="stage" style={{ maxHeight: 320, aspectRatio: "16/10" }}><img src={img(BAT_CUTOUT, 700)} alt="MJ Sports cricket bat" /></div>
      </div></section>

      <main>
        <section className="sec"><div className="wrap prose">
          <Reveal as="p">MJ Sports was founded in <b>2024 in Sialkot, Pakistan</b> — a city known worldwide for its cricket gear craftsmanship. Our founder, <b>Muhammad Javed</b>, widely known as <b>“Meer Sahab”</b>, built MJ Sports with a simple promise: genuine quality, backed by a real replacement guarantee.</Reveal>
          <Reveal as="p">The business is run end-to-end by <b>Hamid Sadique</b> — owner, manager, and the person behind every online order and shop handle at MJ Sports.</Reveal>
          <Reveal as="p">In a short span of time MJ Sports has earned the trust of <b>10,000+ customers</b> in Sialkot alone, selling <b>20,000–30,000+ bats</b> — a milestone built on craftsmanship and our replacement guarantee.</Reveal>
          <Reveal as="p">We’ve opened our <b>first physical branch in Sialkot</b>, alongside our online presence on Mjsports.pk, Facebook and TikTok. MJ Sports bats also travel to <b>Oman, Netherlands, Korea, Bangladesh, Saudi Arabia, Iran, UK, Malaysia</b> and <b>Dubai</b>.</Reveal>
        </div></section>

        <section className="sec dark"><div className="wrap">
          <div className="sec-head"><div><span className="eyebrow">Our promise</span><h2>What you see is what you get</h2></div></div>
          <div className="split">
            <Reveal><p className="lede">When you send advance payment and confirm your order, we record and send you a video of your exact article before packing — so what you see is exactly what you get.</p></Reveal>
            <Reveal><p className="lede">We don’t offer Cash on Delivery: COD payments go through the courier and rarely reach us properly. Advance payment keeps quality control tight and guarantees intact for every customer.</p></Reveal>
          </div>
        </div></section>

        <section className="sec"><div className="wrap"><Reveal className="banner">
          <span className="eyebrow">Visit us</span><h2>See the craftsmanship in person</h2>
          <p className="lede" style={{ marginBottom: 24 }}>Kingra Mor, Sialkot, Pakistan.</p>
          <div className="hero-cta"><MapsLink className="btn btn-accent">Open in Google Maps</MapsLink><Link className="btn btn-line" href="/shop">Shop now</Link></div>
        </Reveal></div></section>
      </main>
      <FooterFull /><WhatsappFloat />
    </>
  );
}
