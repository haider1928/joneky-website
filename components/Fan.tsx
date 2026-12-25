"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ProductCard from "./ProductCard";
import type { Perfume } from "@/lib/catalog";

// Cards start stacked and fan open while the section scrolls up over the hero.
export default function Fan({ title, perfumes }: { title: string; perfumes: Perfume[] }) {
  const ref = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);
  const n = perfumes.length;

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = () => {
      const open = (window.innerHeight - el.getBoundingClientRect().top) / (window.innerHeight * 0.8);
      el.style.setProperty("--open", String(Math.min(1, Math.max(0, open))));
    };
    move();
    window.addEventListener("scroll", move, { passive: true });
    return () => window.removeEventListener("scroll", move);
  }, []);

  return (
    <section className="fan" ref={ref}>
      <header className="head"><h2>{title}</h2><Link href="/shop">See all</Link></header>
      <div className="fan-stage">
        {perfumes.map((p, i) => {
          const d = ((i - at + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);
          return (
            <ProductCard key={p.slug} p={p} className={Math.abs(d) > 2 ? "away" : ""}
              style={{ "--d": d, "--a": Math.abs(d), zIndex: 10 - Math.abs(d) } as React.CSSProperties} />
          );
        })}
        <button className="arrow prev" aria-label="Previous perfume" onClick={() => setAt((at - 1 + n) % n)}>‹</button>
        <button className="arrow next" aria-label="Next perfume" onClick={() => setAt((at + 1) % n)}>›</button>
      </div>
    </section>
  );
}
