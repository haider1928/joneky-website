"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AddButton } from "./Bag";
import { type Perfume, rupees, stockLabel } from "@/lib/catalog";

const SECONDS = 2;
const REST = 6; // how long a tapped case stays lit before the show resumes

// Desktop: hover or keyboard focus lights one case.
// Phones: the lights run by themselves: 1st, 2nd, 3rd, 1st and last together, then the middle.
export default function EliteCase({ title, perfumes }: { title: string; perfumes: Perfume[] }) {
  const [slug, setSlug] = useState(perfumes[0]?.slug);
  const [phone, setPhone] = useState(false);
  const [seen, setSeen] = useState(false);
  const [step, setStep] = useState(0);
  const [tapped, setTapped] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const last = perfumes.length - 1;
  const show = [[0], [1], [2], [0, last], [Math.floor(perfumes.length / 2)]];
  const auto = phone && !tapped;

  useEffect(() => {
    const q = window.matchMedia("(max-width: 760px)");
    const change = () => setPhone(q.matches);
    change();
    q.addEventListener("change", change);
    const watch = new IntersectionObserver(([e]) => { setSeen(e.isIntersecting); if (!e.isIntersecting) setStep(0); }, { threshold: 0.3 });
    if (ref.current) watch.observe(ref.current);
    return () => { q.removeEventListener("change", change); watch.disconnect(); };
  }, []);
  useEffect(() => {
    if (!auto || !seen) return;
    const t = setTimeout(() => setStep((i) => (i + 1) % show.length), SECONDS * 1000);
    return () => clearTimeout(t);
  }, [auto, seen, step, show.length]);
  useEffect(() => {
    if (!tapped) return;
    const t = setTimeout(() => setTapped(0), REST * 1000);
    return () => clearTimeout(t);
  }, [tapped]);

  const lit = auto ? show[step].map((i) => perfumes[i]?.slug) : [slug];
  const p = perfumes.find((x) => x.slug === lit[0]) ?? perfumes[0];
  if (!p) return null;
  const [before, after] = title.split(/elite/i);

  return (
    <section id="elite" className="elite" ref={ref}>
      <div className="elite-wall">
        <div className="cases">
          {perfumes.map((x) => (
            <button key={x.slug} className="niche" aria-pressed={lit.includes(x.slug)} aria-label={x.name}
              onPointerEnter={(e) => e.pointerType === "mouse" && setSlug(x.slug)}
              onFocus={() => setSlug(x.slug)}
              onClick={() => { setSlug(x.slug); setTapped((n) => n + 1); }}>
              <img className="case-off" src="/img/case-off.webp" alt="" />
              <img className="case-on" src="/img/case-on.webp" alt="" />
              <span className="stand"><img src={x.image} alt="" /></span>
            </button>
          ))}
        </div>
        <div className="elite-info" aria-live={auto ? "off" : "polite"}>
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
