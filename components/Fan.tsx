"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ProductCard from "./ProductCard";
import type { Perfume } from "@/lib/catalog";
import { useSwipe } from "./useSwipe";

const SLOTS = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5];
const SECONDS = 1.5;

// Cards start stacked and fan open while the section scrolls up over the hero.
export default function Fan({ title, perfumes }: { title: string; perfumes: Perfume[] }) {
  const ref = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);
  const n = perfumes.length;
  const [seen, setSeen] = useState(false);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const watch = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 });
    watch.observe(ref.current);
    return () => watch.disconnect();
  }, []);

  // Turns on its own. Waits while a card is being looked at; `at` restarts the clock after an arrow click.
  useEffect(() => {
    if (!seen || stopped) return;
    const t = setInterval(() => {
      if (!ref.current?.querySelector(".card.hot, .card.open, .dragging, :focus-visible")) setAt((i) => i + 1);
    }, SECONDS * 1000);
    return () => clearInterval(t);
  }, [at, seen, stopped]);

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

  // Phones: cards follow the finger, then settle on the nearest one.
  const swipe = useSwipe(
    (dx) => {
      const step = (ref.current?.querySelector<HTMLElement>(".card")?.offsetWidth ?? 260) * 0.55;
      const moved = Math.round(-dx / step) || (Math.abs(dx) > 30 ? -Math.sign(dx) : 0);
      setAt((i) => i + Math.max(-3, Math.min(3, moved)));
    },
    (dx, el) => {
      el.style.setProperty("--drag", `${dx}px`);
      el.classList.toggle("dragging", dx !== 0);
    },
  );

  return (
    <section className="fan" ref={ref}>
      <header className="head">
        <h2>{title}</h2>
        <span><button className="hold" onClick={() => setStopped(!stopped)}>{stopped ? "Play" : "Pause"}</button><Link href="/shop">See all</Link></span>
      </header>
      <div className="fan-stage" {...swipe}>
        {/* A ring keyed by position: a card keeps sliding until it is off screen, then it is removed. */}
        {n > 0 && SLOTS.map((d) => {
          const p = perfumes[(((at + d) % n) + n) % n];
          return (
            <ProductCard key={at + d} p={p} offstage={Math.abs(d) > 2}
              style={{ "--d": d, "--a": Math.abs(d), zIndex: 10 - Math.abs(d) } as React.CSSProperties} />
          );
        })}
        <button className="arrow prev" aria-label="Previous perfume" onClick={() => setAt((i) => i - 1)}>‹</button>
        <button className="arrow next" aria-label="Next perfume" onClick={() => setAt((i) => i + 1)}>›</button>
      </div>
    </section>
  );
}
