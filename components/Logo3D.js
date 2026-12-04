"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { CrownShape } from "@/components/BrandMark";
import { WaIcon } from "@/components/Icons";
import { getGeneralWhatsappLink } from "@/lib/whatsapp";
import { TIKTOK_URL, FACEBOOK_URL, MAPS_URL } from "@/lib/catalog";

const LAYERS = 16;
export default function Logo3D() {
  const sec = useRef(null), stack = useRef(null);
  useEffect(() => {
    const s = sec.current;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (s.classList.add("in"), io.disconnect()), { threshold: .25 });
    io.observe(s);
    let tl, g;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) (async () => {
      g = (await import("gsap")).gsap;
      if (!stack.current) return;
      g.set(stack.current, { rotateY: -38, rotateX: 8 });
      tl = g.timeline({ repeat: -1, yoyo: true, defaults: { duration: 3.2, ease: "sine.inOut" } });
      tl.to(stack.current, { rotateY: 38, rotateX: -6 });
    })();
    return () => { io.disconnect(); tl?.kill(); };
  }, []);
  return (
    <section className="logo3d-sec" ref={sec}>
      <div className="wrap">
        <div className="logo3d-h"><span className="eyebrow" style={{ justifyContent: "center" }}>MJ Sports</span><h2>Built in Sialkot. Delivered across Pakistan.</h2></div>
        <div className="logo3d-wrap">
          <div className="cta-side l">
            <Link href="/shop" className="btn btn-accent">Shop all products</Link>
            <Link href="/bats" className="btn btn-line">Cricket bats</Link>
            <Link href="/sports-shoes" className="btn btn-line">Sports shoes</Link>
          </div>
          <div className="logo3d" aria-hidden="true">
            <div className="logo3d-stack" ref={stack}>
              {Array.from({ length: LAYERS }).map((_, i) => (
                <CrownShape key={i} style={{ transform: `translateZ(${(i - LAYERS / 2) * 3.2}px)`, color: i === LAYERS - 1 ? "#F3DC9B" : `hsl(41 ${52 + i}% ${30 + i * 1.7}%)` }} />
              ))}
            </div>
            <span className="logo3d-glow" />
          </div>
          <div className="cta-side r">
            <a href={getGeneralWhatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-wa"><WaIcon width="18" height="18" fill="currentColor" /> WhatsApp us</a>
            <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="btn btn-line">TikTok · 50K+</a>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-line">Visit our shop</a>
          </div>
        </div>
      </div>
    </section>
  );
}
