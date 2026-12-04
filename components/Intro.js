"use client";
import { useEffect, useState } from "react";
import { CrownShape } from "@/components/BrandMark";

/** woodpeck-style lockup: crown spins in centre → shifts left as MJ SPORTS letters rise one by one → dissolves → hero frame rises. */
export default function Intro() {
  const [stage, setStage] = useState(1); // 1 idle · 2 crown · 3 letters · 4 fade · 5 gone
  const letters = "MJ SPORTS".split("");

  const finish = () => {
    try { sessionStorage.setItem("mj_intro", "1"); } catch {}
    document.documentElement.classList.add("no-intro");
  };
  useEffect(() => {
    const html = document.documentElement;
    if (html.classList.contains("no-intro") || matchMedia("(prefers-reduced-motion: reduce)").matches) { setStage(5); return; }
    const t = [
      setTimeout(() => setStage(2), 100),
      setTimeout(() => setStage(3), 1200),
      setTimeout(() => { setStage(4); window.dispatchEvent(new Event("intro-animation-complete")); }, 2400),
      setTimeout(() => { setStage(5); finish(); }, 3500),
    ];
    return () => t.forEach(clearTimeout);
  }, []);

  const skip = () => { setStage(4); window.dispatchEvent(new Event("intro-animation-complete")); setTimeout(() => { setStage(5); finish(); }, 600); };
  if (stage === 5) return null;
  return (
    <div className={`intro ${stage >= 4 ? "fade" : ""}`} aria-hidden={stage >= 4}>
      <div className={`intro-lock ${stage >= 3 ? "lk-on" : ""}`}>
        <CrownShape className={`intro-crown ${stage >= 2 ? "go" : ""}`} />
        <div className="intro-word">
          {letters.map((c, i) => (
            <span key={i} className={c === " " ? "sp" : ""}><i style={{ transitionDelay: `${120 + i * 60}ms` }}>{c === " " ? "\u00A0" : c}</i></span>
          ))}
        </div>
      </div>
      <button className="intro-skip" onClick={skip}>Skip intro</button>
    </div>
  );
}
