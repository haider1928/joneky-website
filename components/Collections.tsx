"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { type Collection, type Perfume, inCollection, rupees } from "@/lib/catalog";

const SECONDS = 5;

// Moves to the next collection on its own while the section is on screen.
// Holds while a card is hovered, while using the keyboard, or after "Pause".
export default function Collections({ collections, perfumes }: { collections: Collection[]; perfumes: Perfume[] }) {
  const ref = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);
  const [seen, setSeen] = useState(false);
  const [held, setHeld] = useState(false);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const watch = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    watch.observe(ref.current);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    if (!seen || held || stopped) return;
    const t = setTimeout(() => setAt((i) => (i + 1) % collections.length), SECONDS * 1000);
    return () => clearTimeout(t);
  }, [at, seen, held, stopped, collections.length]);

  const c = collections[at];
  if (!c) return null;
  return (
    <section className="collections" ref={ref} style={{ backgroundColor: c.color }}
      onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)} onBlur={() => setHeld(false)}>
      {collections.map((x, i) => (
        <div key={x.slug} className={i === at ? "scene on" : "scene"} style={{ backgroundImage: `url(${x.background})` }} aria-hidden="true" />
      ))}
      <h2 key={c.slug} className="rise"><span>{c.lead}</span>{c.name}</h2>
      <div key={`${c.slug}-row`} className="row">
        {perfumes.filter((p) => inCollection(p, c.slug)).map((p, i) => (
          <Link key={p.slug} href={`/perfumes/${p.slug}`} className="tile"
            onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)} onPointerLeave={() => setHeld(false)}
            style={{ background: p.color, color: p.ink, "--r": `${i % 2 ? 4 : -4}deg`, animationDelay: `${i * 80}ms` } as React.CSSProperties}>
            <span className="pill">{rupees(p.price)}</span>
            <img src={p.image} alt="" />
            <strong>{p.name}</strong>
          </Link>
        ))}
      </div>
      <div className="tabs">
        {collections.map((x, i) => (
          <button key={x.slug} aria-pressed={i === at} onClick={() => { setAt(i); setHeld(false); }}>{x.lead} {x.name.toLowerCase()}</button>
        ))}
        <Link href={`/shop?c=${c.slug}`}>Shop this collection</Link>
        <button className="hold" onClick={() => setStopped(!stopped)}>{stopped ? "Play" : "Pause"}</button>
      </div>
    </section>
  );
}
