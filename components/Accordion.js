"use client";
import { useState } from "react";

export default function Accordion({ items, single = true, variant = "" }) {
  const [open, setOpen] = useState(single ? 0 : -1);
  return (
    <div className={`acc ${variant}`}>
      {items.map((it, i) => (
        <div key={i} className={`acc-i ${open === i ? "open" : ""}`}>
          <h3 style={{ all: "unset" }}>
            <button className="acc-q" aria-expanded={open === i} aria-controls={`acc-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>{it.q}<i /></button>
          </h3>
          <div className="acc-a" id={`acc-${i}`} role="region"><div><p>{it.a}</p></div></div>
        </div>
      ))}
    </div>
  );
}
