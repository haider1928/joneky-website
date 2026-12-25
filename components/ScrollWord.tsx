"use client";
import { useEffect, useRef } from "react";

// Large word that slides sideways behind the bottle as you scroll.
export default function ScrollWord({ word }: { word: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = () => {
      const box = el.parentElement!.getBoundingClientRect();
      const offset = (box.top + box.height / 2 - window.innerHeight / 2) / window.innerHeight;
      el.style.transform = `translateX(${offset * 8}%)`;
    };
    move();
    window.addEventListener("scroll", move, { passive: true });
    return () => window.removeEventListener("scroll", move);
  }, []);
  return <span ref={ref} className="behind" aria-hidden="true">{word}</span>;
}
