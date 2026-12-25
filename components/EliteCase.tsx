"use client";
import { useState } from "react";
import Link from "next/link";
import { AddButton } from "./Bag";
import { type Perfume, rupees, stockLabel } from "@/lib/catalog";

// Display cases stand still. Hover, tap or keyboard focus lights one at a time.
export default function EliteCase({ title, perfumes }: { title: string; perfumes: Perfume[] }) {
  const [slug, setSlug] = useState(perfumes[0]?.slug);
  const p = perfumes.find((x) => x.slug === slug) ?? perfumes[0];
  if (!p) return null;
  const [before, after] = title.split(/elite/i);

  return (
    <section id="elite" className="elite">
      <div className="elite-wall">
        <div className="cases">
          {perfumes.map((x) => (
            <button key={x.slug} className="niche" aria-pressed={x.slug === p.slug} aria-label={x.name}
              onPointerEnter={(e) => e.pointerType === "mouse" && setSlug(x.slug)}
              onFocus={() => setSlug(x.slug)} onClick={() => setSlug(x.slug)}>
              <img className="case-off" src="/img/case-off.webp" alt="" />
              <img className="case-on" src="/img/case-on.webp" alt="" />
              <span className="stand"><img src={x.image} alt="" /></span>
            </button>
          ))}
        </div>
        <div className="elite-info" aria-live="polite">
          <h3><Link href={`/perfumes/${p.slug}`}>{p.name}</Link></h3>
          <p className="scent">{p.feel}</p>
          <p className="scent">{[...p.notes.top, ...p.notes.heart, ...p.notes.base].join(" · ")}</p>
          <p>{rupees(p.price)} · {stockLabel(p.stock)}</p>
          <AddButton slug={p.slug} className="btn pill-btn" disabled={p.stock === 0}>Add to bag</AddButton>
        </div>
      </div>
      <header className="elite-title">
        <p>JONEKEY · ELITE COLLECTION</p>
        <h2>{before}<em>elite</em>{after}</h2>
      </header>
    </section>
  );
}
