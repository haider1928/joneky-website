"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AddButton } from "./Bag";
import { type Perfume, rupees, stockLabel } from "@/lib/catalog";

const layers = ["top", "heart", "base"] as const;

// The one product card used everywhere. The bottle stands on its own scene;
// hover (or first tap) enlarges it, follows the pointer and opens the scent notes.
export default function ProductCard({ p, style, offstage }: { p: Perfume; style?: React.CSSProperties; offstage?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [hot, setHot] = useState(false); // mouse only, so touch never leaves a card stuck open
  const place = (style as Record<string, unknown> | undefined)?.["--d"];

  useEffect(() => setOpen(false), [place]);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const follow = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--px", ((e.clientX - box.left) / box.width - 0.5).toFixed(3));
    e.currentTarget.style.setProperty("--py", ((e.clientY - box.top) / box.height - 0.5).toFixed(3));
  };
  const rest = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.removeProperty("--px");
    e.currentTarget.style.removeProperty("--py");
  };

  return (
    <article ref={ref} className={`card${open ? " open" : ""}${hot ? " hot" : ""}`} inert={offstage} onPointerMove={follow}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHot(true)}
      onPointerLeave={(e) => { setHot(false); rest(e); }}
      style={{ "--ink-top": p.ink, "--stand": p.stand, ...style } as React.CSSProperties}>
      <div className="face">
        <Link href={`/perfumes/${p.slug}`}
          onClick={(e) => { if (!open && window.matchMedia("(hover: none)").matches) { e.preventDefault(); setOpen(true); } }}>
          <img className="art" src={p.scene} alt="" loading="lazy" />
          <span className="bottle"><img src={p.image} alt="" loading="lazy" /></span>
          <h3>{p.name}</h3>
          <span className="sheet">
            <span className="more">
              <span className="more-in">
                <span className="feel">{p.feel}</span>
                {layers.map((k) => <span key={k} className="note"><b>{k}</b>{p.notes[k].join(", ")}</span>)}
                <span className="lasts">Lasts {p.lasts}</span>
              </span>
            </span>
            <span className="buy"><strong>{rupees(p.price)}</strong><span>{stockLabel(p.stock)}</span></span>
          </span>
        </Link>
        <AddButton slug={p.slug} className="plus" label={`Add ${p.name} to bag`} disabled={p.stock === 0}>+</AddButton>
      </div>
    </article>
  );
}
