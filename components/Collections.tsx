"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { type Collection, type Perfume, rupees } from "@/lib/catalog";

// Changes collection every few seconds; stops while the visitor is using it.
export default function Collections({ collections, perfumes }: { collections: Collection[]; perfumes: Perfume[] }) {
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setAt((i) => (i + 1) % collections.length), 4500);
    return () => clearInterval(t);
  }, [paused, collections.length, at]);

  const c = collections[at];
  if (!c) return null;
  return (
    <section className="collections" style={{ background: c.color }}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <h2 key={c.slug} className="rise"><span>{c.lead}</span>{c.name}</h2>
      <div key={`${c.slug}-row`} className="row">
        {perfumes.filter((p) => p.collection === c.slug).map((p, i) => (
          <Link key={p.slug} href={`/perfumes/${p.slug}`} className="tile"
            style={{ background: p.color, color: p.ink, "--r": `${i % 2 ? 4 : -4}deg`, animationDelay: `${i * 80}ms` } as React.CSSProperties}>
            <span className="pill">{rupees(p.price)}</span>
            <img src={p.image} alt="" />
            <strong>{p.name}</strong>
          </Link>
        ))}
      </div>
      <div className="tabs">
        {collections.map((x, i) => (
          <button key={x.slug} aria-pressed={i === at} onClick={() => setAt(i)}>{x.lead} {x.name.toLowerCase()}</button>
        ))}
        <Link href={`/shop?c=${c.slug}`}>Shop this collection</Link>
      </div>
    </section>
  );
}
