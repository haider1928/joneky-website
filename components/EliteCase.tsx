"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AddButton } from "./Bag";
import { type Perfume, rupees, stockLabel } from "@/lib/catalog";

// Scrolling walks along the display cases; the one in the middle gets the spotlight.
export default function EliteCase({ title, perfumes }: { title: string; perfumes: Perfume[] }) {
  const ref = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);
  const n = perfumes.length;

  useEffect(() => {
    const move = () => {
      const el = ref.current;
      if (!el) return;
      const box = el.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -box.top / (box.height - window.innerHeight)));
      setAt(Math.round(progress * (n - 1)));
    };
    move();
    window.addEventListener("scroll", move, { passive: true });
    window.addEventListener("resize", move);
    return () => { window.removeEventListener("scroll", move); window.removeEventListener("resize", move); };
  }, [n]);

  const go = (i: number) => {
    const el = ref.current!;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (i / Math.max(1, n - 1)) * (el.offsetHeight - window.innerHeight) });
  };

  const p = perfumes[at];
  if (!p) return null;
  return (
    <section id="elite" className="elite" ref={ref} style={{ height: `${100 + (n - 1) * 45}vh` }}>
      <div className="elite-view">
        <h2>{title}</h2>
        <div className="cases">
          <div className="track" style={{ "--i": at } as React.CSSProperties}>
            {perfumes.map((x, i) => (
              <button key={x.slug} className="niche" aria-pressed={i === at} aria-label={x.name} onClick={() => go(i)}>
                <span className="beam" />
                <img src={x.image} alt="" />
                <span className="ledge" />
              </button>
            ))}
          </div>
        </div>
        <div className="elite-info" aria-live="polite">
          <h3><Link href={`/perfumes/${p.slug}`}>{p.name}</Link></h3>
          <p>{p.notes.top.join(", ")}, {p.notes.heart.join(", ")}, {p.notes.base.join(", ")}</p>
          <p><strong>{rupees(p.price)}</strong> · {stockLabel(p.stock)}</p>
          <AddButton slug={p.slug} disabled={p.stock === 0}>Add to bag</AddButton>
        </div>
      </div>
    </section>
  );
}
