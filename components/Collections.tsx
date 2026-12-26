"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { type Collection, type Perfume, inCollection } from "@/lib/catalog";
import ProductCard from "./ProductCard";
import { useSwipe } from "./useSwipe";

const SECONDS = 1.5;

// Moves to the next collection on its own while the section is on screen.
// Waits while a card is being looked at, or after "Pause".
export default function Collections({ collections, perfumes }: { collections: Collection[]; perfumes: Perfume[] }) {
  const ref = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);
  const [seen, setSeen] = useState(false);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const watch = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    watch.observe(ref.current);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    if (!seen || stopped) return;
    const t = setInterval(() => {
      if (!ref.current?.querySelector(".card.hot, .card.open, :focus-visible")) setAt((i) => (i + 1) % collections.length);
    }, SECONDS * 1000);
    return () => clearInterval(t);
  }, [at, seen, stopped, collections.length]);

  const swipe = useSwipe((dx) => {
    if (Math.abs(dx) > 40) setAt((i) => (i - Math.sign(dx) + collections.length) % collections.length);
  });
  const c = collections[at];
  if (!c) return null;
  return (
    <section id="collections" className="collections" ref={ref} {...swipe} style={{ backgroundColor: c.color }}>
      {collections.map((x, i) => (
        <div key={x.slug} className={i === at ? "scene on" : "scene"} style={{ backgroundImage: `url(${x.background})` }} aria-hidden="true" />
      ))}
      <h2 key={c.slug} className="rise"><span>{c.lead}</span>{c.name}</h2>
      <div key={`${c.slug}-row`} className="row">
        {perfumes.filter((p) => inCollection(p, c.slug)).map((p, i) => (
          <div key={p.slug} className="tile" style={{ "--r": `${i % 2 ? 4 : -4}deg`, animationDelay: `${i * 60}ms` } as React.CSSProperties}>
            <ProductCard p={p} />
          </div>
        ))}
      </div>
      <div className="tabs">
        {collections.map((x, i) => (
          <button key={x.slug} aria-pressed={i === at} onClick={() => setAt(i)}>{x.lead} {x.name.toLowerCase()}</button>
        ))}
        <Link href={`/shop?c=${c.slug}`}>Shop this collection</Link>
        <button className="hold" onClick={() => setStopped(!stopped)}>{stopped ? "Play" : "Pause"}</button>
      </div>
    </section>
  );
}
