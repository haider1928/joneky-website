"use client";
import { useState } from "react";
import { type Perfume, rupees } from "@/lib/catalog";

const layers = [["top", "First 15 minutes"], ["heart", "Next few hours"], ["base", "What stays"]] as const;

export default function Shelf({ perfumes }: { perfumes: Perfume[] }) {
  const [slug, setSlug] = useState(perfumes[0]?.slug);
  const active = perfumes.find((p) => p.slug === slug) ?? perfumes[0];
  if (!active) return <p>New bottles are on the way.</p>;
  return (
    <>
      <div className="shelf">
        {perfumes.map((p) => (
          <button key={p.slug} className="case" style={{ background: p.color }} aria-pressed={p.slug === active.slug} onClick={() => setSlug(p.slug)}>
            <span className="case-name">{p.name}</span>
            <img src={p.image} alt={`${p.name} bottle`} width={640} height={800} loading="lazy" />
            <span className="case-row"><span>{rupees(p.price)}</span><span>{p.stock === null ? "" : p.stock === 0 ? "Sold out" : `${p.stock} left`}</span></span>
          </button>
        ))}
      </div>
      <div className="notes" aria-live="polite">
        <h3>{active.name}, {active.sizeMl} ml</h3>
        <dl>
          {layers.map(([key, when]) => (
            <div key={key}>
              <dt>{when}</dt>
              <dd>{active.notes[key].join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}
