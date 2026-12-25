import Link from "next/link";
import { AddButton } from "./Bag";
import { type Perfume, rupees, stockLabel } from "@/lib/catalog";

export default function ProductCard({ p, style, offstage }: { p: Perfume; style?: React.CSSProperties; offstage?: boolean }) {
  return (
    <article className="card" inert={offstage} style={{ background: p.color, color: p.ink, ...style }}>
      <Link href={`/perfumes/${p.slug}`}>
        <h3>{p.name}</h3>
        <img src={p.image} alt={`${p.name} bottle`} loading="lazy" />
        <span className="card-meta"><strong>{rupees(p.price)}</strong><span>{stockLabel(p.stock)}</span></span>
      </Link>
      <AddButton slug={p.slug} className="plus" label={`Add ${p.name} to bag`} disabled={p.stock === 0}>+</AddButton>
    </article>
  );
}
