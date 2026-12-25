import { notFound } from "next/navigation";
import { AddButton } from "@/components/Bag";
import ProductCard from "@/components/ProductCard";
import { getPerfumes, rupees, stockLabel } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };
const layers = [["top", "First 15 minutes"], ["heart", "Next few hours"], ["base", "What stays"]] as const;

export async function generateStaticParams() {
  return (await getPerfumes()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = (await getPerfumes()).find((x) => x.slug === slug);
  return { title: p ? `${p.name} | JONEKEY` : "JONEKEY" };
}

export default async function Product({ params }: Props) {
  const { slug } = await params;
  const all = await getPerfumes();
  const p = all.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <main>
      <section className="product">
        <div className="shot"><ProductCard p={p} /></div>
        <div className="wrap">
          <h1>{p.name}</h1>
          <p className="price">{rupees(p.price)} <span>{p.sizeMl} ml · {stockLabel(p.stock)}</span></p>
          <p className="about">{p.feel} Lasts {p.lasts}.</p>
          <div className="actions">
            <AddButton slug={p.slug} disabled={p.stock === 0}>Add bottle to bag</AddButton>
            {p.tester && <AddButton slug={p.slug} kind="tester" className="btn ghost">Add {p.tester.sizeMl} ml tester, {rupees(p.tester.price)}</AddButton>}
          </div>
          <dl className="timeline">
            {layers.map(([key, when]) => <div key={key}><dt>{when}</dt><dd>{p.notes[key].join(", ")}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="wrap">
        <h2>More like this</h2>
        <div className="grid">
          {all.filter((x) => x.collection === p.collection && x.slug !== p.slug).slice(0, 4).map((x) => <ProductCard key={x.slug} p={x} />)}
        </div>
      </section>
    </main>
  );
}
