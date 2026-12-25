"use client";
import { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { type Perfume, rupees } from "@/lib/catalog";

type Line = { slug: string; kind: "bottle" | "tester"; qty: number };
type Ctx = { add: (slug: string, kind?: Line["kind"]) => void; open: () => void; count: number };
const BagContext = createContext<Ctx>({ add: () => {}, open: () => {}, count: 0 });
export const useBag = () => useContext(BagContext);

export default function BagProvider({ perfumes, children }: { perfumes: Perfume[]; children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [shown, setShown] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("bag") ?? "[]");
      if (Array.isArray(saved)) setLines(saved);
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) try { localStorage.setItem("bag", JSON.stringify(lines)); } catch {}
  }, [lines, ready]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setShown(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  const change = (slug: string, kind: Line["kind"], by: number) =>
    setLines((all) => {
      const stock = perfumes.find((p) => p.slug === slug)?.stock;
      const max = kind === "bottle" && stock != null ? stock : 10;
      const found = all.find((l) => l.slug === slug && l.kind === kind);
      const qty = Math.min(max, (found?.qty ?? 0) + by);
      if (qty <= 0) return all.filter((l) => l !== found);
      return found ? all.map((l) => (l === found ? { ...l, qty } : l)) : [...all, { slug, kind, qty }];
    });

  const items = lines.flatMap((l) => {
    const p = perfumes.find((x) => x.slug === l.slug);
    const price = l.kind === "bottle" ? p?.price : p?.tester?.price;
    return p && price != null ? [{ ...l, p, price }] : [];
  });
  const count = items.reduce((n, i) => n + i.qty, 0);
  const total = items.reduce((n, i) => n + i.qty * i.price, 0);

  return (
    <BagContext.Provider value={{ add: (slug, kind = "bottle") => { change(slug, kind, 1); setShown(true); }, open: () => setShown(true), count }}>
      {children}
      {shown && (
        <div className="drawer" role="dialog" aria-modal="true" aria-label="Your bag">
          <button className="shade" aria-label="Close bag" onClick={() => setShown(false)} />
          <aside>
            <header><h2>Your bag</h2><button onClick={() => setShown(false)} autoFocus>Close</button></header>
            <ul>
              {items.length === 0 && <li>Your bag is empty. <Link href="/shop" onClick={() => setShown(false)}>Browse perfumes</Link></li>}
              {items.map((i) => (
                <li key={i.slug + i.kind} className="line">
                  <img src={i.p.image} alt="" />
                  <div>
                    <strong>{i.p.name}</strong>
                    <span>{i.kind === "bottle" ? `${i.p.sizeMl} ml bottle` : `${i.p.tester!.sizeMl} ml tester`}, {rupees(i.price)}</span>
                    <span className="qty">
                      <button onClick={() => change(i.slug, i.kind, -1)} aria-label={`One less ${i.p.name}`}>−</button>
                      {i.qty}
                      <button onClick={() => change(i.slug, i.kind, 1)} aria-label={`One more ${i.p.name}`}>+</button>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
            <footer>
              <p><span>Subtotal</span><strong>{rupees(total)}</strong></p>
              <button className="btn" disabled>Checkout opens soon</button>
            </footer>
          </aside>
        </div>
      )}
    </BagContext.Provider>
  );
}

export function BagButton() {
  const { open, count } = useBag();
  return <button className="bag-btn" onClick={open}>Bag ({count})</button>;
}

export function AddButton({ slug, kind, className = "btn", children, label, disabled }:
  { slug: string; kind?: "bottle" | "tester"; className?: string; children: React.ReactNode; label?: string; disabled?: boolean }) {
  const { add } = useBag();
  return <button className={className} aria-label={label} disabled={disabled} onClick={() => add(slug, kind)}>{children}</button>;
}
