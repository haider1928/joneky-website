"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useBag } from "./Bag";
import { type Perfume, rupees } from "@/lib/catalog";

const links = [["/shop", "Shop"], ["/#elite", "Elite"], ["/#collections", "Collections"], ["/#testers", "Testers"]] as const;
const ideas = ["Oud", "Amber", "Rose", "Lime", "Vanilla"];

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

const words = (p: Perfume) => [p.name, p.feel, p.collection, `for ${p.audience}`, ...p.notes.top, ...p.notes.heart, ...p.notes.base]
  .join(" ").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

// A floating bar: it tightens on scroll, search unfolds inside it, and phones get a drop-down menu.
export default function Header({ brand, perfumes }: { brand: string; perfumes: Perfume[] }) {
  const [panel, setPanel] = useState<"" | "search" | "menu">("");
  const [small, setSmall] = useState(false);
  const [q, setQ] = useState("");
  const root = useRef<HTMLElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const nav = useRef<HTMLElement>(null);
  const { open, count } = useBag();
  const router = useRouter();
  const path = usePathname();

  useEffect(() => {
    const scroll = () => setSmall(window.scrollY > 40);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  useEffect(() => { setPanel(""); setQ(""); }, [path]);
  useEffect(() => {
    if (!panel) return;
    const away = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setPanel("");
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setPanel("");
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", esc); };
  }, [panel]);

  const term = q.trim().normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  const found = term ? perfumes.filter((p) => words(p).includes(term)).slice(0, 5) : [];
  const toggleSearch = () => {
    if (panel === "search") return setPanel("");
    setPanel("search");
    // Focus inside the tap itself so phone keyboards open.
    input.current?.closest("form")?.removeAttribute("inert");
    input.current?.focus({ preventScroll: true });
  };
  const slide = (e: React.SyntheticEvent<HTMLElement>) => {
    nav.current?.style.setProperty("--x", `${e.currentTarget.offsetLeft}px`);
    nav.current?.style.setProperty("--w", `${e.currentTarget.offsetWidth}px`);
  };

  return (
    <header ref={root} className={`top ${small ? "small" : ""} ${panel}`}>
      <div className="island">
        <Link href="/" className="logo" onClick={() => setPanel("")}><img src="/img/logo.webp" alt="" width={40} height={40} /><span>{brand}</span></Link>
        <div className="middle">
          <nav ref={nav} inert={panel === "search"}>
            {links.map(([href, label]) => <Link key={href} href={href} onPointerEnter={slide} onFocus={slide}>{label}</Link>)}
          </nav>
          <form role="search" className="find" inert={panel !== "search"}
            onSubmit={(e) => { e.preventDefault(); if (found[0]) { router.push(`/perfumes/${found[0].slug}`); setPanel(""); } }}>
            <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name or note" aria-label="Search perfumes" enterKeyHint="search" />
          </form>
        </div>
        <button className="round" onClick={toggleSearch} aria-expanded={panel === "search"} aria-label={panel === "search" ? "Close search" : "Search"}>
          <Icon d={panel === "search" ? "M6 6l12 12M18 6L6 18" : "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4"} />
        </button>
        <button className="round" onClick={open} aria-label={`Bag, ${count} items`}>
          <Icon d="M6 8h12l1 12H5L6 8zM9 8V6a3 3 0 0 1 6 0v2" />
          {count > 0 && <span key={count} className="count-dot">{count}</span>}
        </button>
        <button className="round burger" onClick={() => setPanel(panel === "menu" ? "" : "menu")} aria-expanded={panel === "menu"} aria-label="Menu"><i /><i /></button>
      </div>

      {panel === "search" && (
        <div className="drop">
          {!term && <p className="ideas">{ideas.map((w, i) => <button key={w} style={{ animationDelay: `${i * 40}ms` }} onClick={() => setQ(w)}>{w}</button>)}</p>}
          {term && found.length === 0 && <p className="none">No perfume matches “{q.trim()}”. Try oud, rose or lime.</p>}
          {found.map((p, i) => (
            <Link key={p.slug} href={`/perfumes/${p.slug}`} className="hit" style={{ animationDelay: `${i * 40}ms` }} onClick={() => setPanel("")}>
              <img src={p.image} alt="" />
              <span><strong>{p.name}</strong><small>{[...p.notes.top, ...p.notes.base].join(", ")}</small></span>
              <b>{rupees(p.price)}</b>
            </Link>
          ))}
        </div>
      )}
      {panel === "menu" && (
        <nav className="drop menu">
          {links.map(([href, label], i) => <Link key={href} href={href} style={{ animationDelay: `${i * 50}ms` }} onClick={() => setPanel("")}>{label}</Link>)}
        </nav>
      )}
    </header>
  );
}
