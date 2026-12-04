import Link from "next/link";
import Navbar from "@/components/Navbar";
import { FooterFull, WhatsappFloat } from "@/components/Footer";
import FaqList from "@/components/FaqList";

export const metadata = { title: "FAQ — Orders, Payment & Delivery", description: "Answers about ordering from MJ Sports: advance payment, video confirmation, delivery options, replacement guarantee and visiting our Sialkot shop.", alternates: { canonical: "/faq" } };

const QA = [
  { q: "How do I place an order?", a: "Add items to your cart, choose pickup or home delivery, then confirm — your order slip opens in WhatsApp so our team can confirm availability and payment details with you." },
  { q: "Do you offer Cash on Delivery?", a: "No. COD payments pass through the courier company and rarely reach us properly, so orders are confirmed with advance payment. This keeps quality control tight and guarantees intact for every customer." },
  { q: "Will I see my exact item before it ships?", a: "Yes. After you send advance payment and confirm the order, we record and send you a video of your exact article before packing." },
  { q: "What are the delivery options?", a: "Come to our shop in Sialkot for free pickup, or choose home delivery for {fee} per order. Orders are dispatched from Sialkot within 24–48 hours." },
  { q: "Is there a replacement guarantee?", a: "Yes. Every order, anywhere in Pakistan, ships with our genuine replacement guarantee." },
  { q: "Do you ship outside Pakistan?", a: "MJ Sports bats have travelled to Oman, Netherlands, Korea, Bangladesh, Saudi Arabia, Iran, UK, Malaysia and Dubai. Message us on WhatsApp for international orders." },
  { q: "Where is your shop?", a: "Kingra Mor, Sialkot, Pakistan. Open the Google Maps link on our contact page for directions." },
  { q: "Can I ask about weight, grip or sizing first?", a: "Of course — use the WhatsApp question link on any product page, or message us directly." },
];

export default function FAQ() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: QA.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a.replaceAll("{fee}", "PKR 700") } })) };
  return (
    <>
      <Navbar />
      <section className="phero"><div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>FAQ</span></nav>
        <h1>Good To Know</h1><p>Payment, delivery and guarantees — the straight answers.</p>
      </div></section>
      <main className="wrap" style={{ maxWidth: 860, padding: "clamp(36px,6vw,80px) var(--pad)" }}>
        <FaqList items={QA} />
        <div className="note" style={{ marginTop: 36 }}>Still unsure? <Link href="/contact" style={{ textDecoration: "underline", fontWeight: 700 }}>Contact us</Link> and we’ll help.</div>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <FooterFull /><WhatsappFloat />
    </>
  );
}
