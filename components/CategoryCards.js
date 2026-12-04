"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import Icon from "@/components/Icons";
import { img } from "@/lib/catalog";

export default function CategoryCards({ items }) {
  const root = useRef(null);
  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctx;
    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        const cards = el.querySelectorAll(".cat3");
        gsap.set(cards, { opacity: 0, y: 90, rotateX: -28, scale: .9, transformOrigin: "50% 100%" });
        ScrollTrigger.batch(cards, { start: "top 88%", once: true,
          onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, rotateX: 0, scale: 1, duration: 1, ease: "power3.out", stagger: .12, clearProps: "transform,opacity" }) });
      }, el);
    })();
    return () => ctx?.revert();
  }, [items.length]);

  const move = (e) => {
    if (matchMedia("(hover: none)").matches) return;
    const c = e.currentTarget, r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    c.style.setProperty("--ry", `${(x - .5) * 14}deg`); c.style.setProperty("--rx", `${-(y - .5) * 14}deg`);
    c.style.setProperty("--px", `${(x - .5) * -18}px`); c.style.setProperty("--py", `${(y - .5) * -18}px`);
    c.style.setProperty("--gx", `${x * 100}%`); c.style.setProperty("--gy", `${y * 100}%`);
  };
  const leave = (e) => { const c = e.currentTarget; ["--rx", "--ry", "--px", "--py"].forEach((k) => c.style.removeProperty(k)); };

  return (
    <div className="cats3" ref={root}>
      {items.map((c, i) => (
        <Link key={c.slug} href={`/${c.slug}`} className="cat3" onPointerMove={move} onPointerLeave={leave}>
          {c.image ? <img src={img(c.image, 640)} alt="" loading="lazy" /> : <span className="cat3-ph" />}
          <span className="n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          <span className="ar"><Icon n="arrow" width="16" height="16" style={{ stroke: "currentColor", fill: "none", strokeWidth: 2 }} /></span>
          <span className="in"><small>{c.count} {c.count === 1 ? "product" : "products"}</small><h3>{c.label}</h3></span>
        </Link>
      ))}
    </div>
  );
}
