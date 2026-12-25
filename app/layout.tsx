import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "./globals.css";
import BagProvider, { BagButton } from "@/components/Bag";
import { getPerfumes, isSample } from "@/lib/catalog";
import { content as c } from "@/lib/content";

export const metadata: Metadata = {
  title: "JONEKEY: perfumes made in Lahore",
  description: "Oud, amber and fresh perfumes in glass bottles, with testers so you can try before you buy.",
};

const logo = <><img src="/img/logo.webp" alt="" width={40} height={40} />{c.brand}</>;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const perfumes = await getPerfumes();
  return (
    <html lang="en">
      <body>
        <BagProvider perfumes={perfumes}>
          {isSample && <p className="sample">Preview: prices, stock, notes and collections are sample data.</p>}
          <header className="bar">
            <Link href="/" className="logo">{logo}</Link>
            <nav><Link href="/shop">Shop</Link><Link href="/#elite">Elite</Link><Link href="/#testers">Testers</Link></nav>
            <BagButton />
          </header>
          {children}
          <footer className="foot">
            <span className="logo">{logo}</span>
            <a href={`mailto:${c.email}`}>{c.email}</a>
            <span>{c.city}, Pakistan</span>
          </footer>
        </BagProvider>
      </body>
    </html>
  );
}
