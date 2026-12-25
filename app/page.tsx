import Shelf from "@/components/Shelf";
import ScrollWord from "@/components/ScrollWord";
import { getPerfumes, isSample, rupees } from "@/lib/catalog";
import { content as c } from "@/lib/content";

export default async function Home() {
  const perfumes = await getPerfumes();
  const testers = perfumes.filter((p) => p.tester);
  const left = perfumes.reduce((n, p) => n + (p.stock ?? 0), 0);
  const facts = [
    [String(perfumes.length), "perfumes"],
    [String(left), "bottles left"],
    ...(testers.length ? [[rupees(Math.min(...testers.map((p) => p.tester!.price))), "testers start at"]] : []),
  ];

  return (
    <>
      {isSample && <p className="sample">Preview: prices, stock and notes are sample data.</p>}
      <header className="bar">
        <a href="#top" className="logo"><img src="/img/logo.webp" alt="" width={40} height={40} />{c.brand}</a>
        <nav><a href="#perfumes">Perfumes</a><a href="#testers">Testers</a><a href="#contact">Contact</a></nav>
      </header>

      <main id="top">
        <section className="hero">
          <picture>
            <source media="(max-width: 760px)" srcSet="/img/hero-tall.webp" />
            <img src="/img/hero-wide.webp" alt="JONEKEY Noir and Elixir bottles on burgundy velvet and black satin" width={1344} height={756} fetchPriority="high" />
          </picture>
          <div className="hero-copy">
            <h1>{c.hero.title}</h1>
            <p>{c.hero.text}</p>
            <div className="actions">
              <a className="btn" href="#perfumes">{c.hero.primary}</a>
              {testers.length > 0 && <a className="link" href="#testers">{c.hero.secondary}</a>}
            </div>
          </div>
        </section>

        <section id="perfumes" className="wrap">
          <h2>{c.shelfTitle}</h2>
          <Shelf perfumes={perfumes} />
        </section>

        <section className="feature">
          <div className="stage">
            <ScrollWord word={c.feature.word} />
            <img src="/img/elixir-cutout.webp" alt="JONEKEY Elixir bottle" loading="lazy" />
          </div>
          <div className="feature-copy corners">
            <h2>{c.feature.title}</h2>
            <p>{c.feature.text}</p>
          </div>
        </section>

        <dl className="facts wrap">
          {facts.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>

        {testers.length > 0 && (
          <section id="testers" className="wrap">
            <h2>{c.testersTitle}</h2>
            <ul className="testers">
              {testers.map((p) => (
                <li key={p.slug}>
                  <span className="t-name">{p.name}</span>
                  <span>{p.tester!.sizeMl} ml for {rupees(p.tester!.price)}</span>
                  <span>{rupees(p.tester!.credit)} off your full bottle</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      <footer id="contact" className="wrap">
        <span className="logo"><img src="/img/logo.webp" alt="" width={40} height={40} />{c.brand}</span>
        <a href={`mailto:${c.email}`}>{c.email}</a>
        <span>{c.city}, Pakistan</span>
      </footer>
    </>
  );
}
