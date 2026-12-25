import Link from "next/link";
import Fan from "@/components/Fan";
import EliteCase from "@/components/EliteCase";
import Collections from "@/components/Collections";
import ScrollWord from "@/components/ScrollWord";
import { AddButton } from "@/components/Bag";
import { getCollections, getPerfumes, rupees } from "@/lib/catalog";
import { content as c } from "@/lib/content";

export default async function Home() {
  const [perfumes, collections] = await Promise.all([getPerfumes(), getCollections()]);
  const featured = c.featured.flatMap((s) => perfumes.filter((p) => p.slug === s));
  const hero = perfumes.find((p) => p.slug === c.feature.slug);
  const testerFrom = Math.min(...perfumes.flatMap((p) => (p.tester ? [p.tester.price] : [])));

  return (
    <main>
      <section className="hero">
        <picture>
          <source media="(max-width: 760px)" srcSet="/img/hero-tall.webp" />
          <img src="/img/hero-wide.webp" alt="JONEKEY bottles on burgundy velvet and black satin" fetchPriority="high" />
        </picture>
        <div className="hero-copy">
          <h1>{c.hero.title}</h1>
          <p>{c.hero.text}</p>
          <div className="actions">
            <Link className="btn" href="/shop">{c.hero.primary}</Link>
            <a className="link" href="#elite">{c.hero.secondary}</a>
          </div>
        </div>
      </section>

      <Fan title={c.iconsTitle} perfumes={featured} />
      <EliteCase title={c.eliteTitle} perfumes={perfumes.filter((p) => p.elite)} />
      <Collections collections={collections} perfumes={perfumes} />

      {hero?.tester && (
        <section id="testers" className="feature">
          <div className="stage">
            <ScrollWord word={c.feature.word} />
            <img src={hero.image} alt={`${hero.name} bottle`} loading="lazy" />
          </div>
          <div className="feature-copy corners">
            <h2>{c.feature.title}</h2>
            <p>{c.feature.text}</p>
            <AddButton slug={hero.slug} kind="tester">Add {hero.name} tester, {rupees(hero.tester.price)}</AddButton>
          </div>
        </section>
      )}

      <dl className="facts">
        <div><dt>perfumes</dt><dd>{perfumes.length}</dd></div>
        <div><dt>collections</dt><dd>{collections.length}</dd></div>
        <div><dt>testers start at</dt><dd>{rupees(testerFrom)}</dd></div>
      </dl>
    </main>
  );
}
