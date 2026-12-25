import ShopGrid from "@/components/ShopGrid";
import { getCollections, getPerfumes } from "@/lib/catalog";

export const metadata = { title: "Shop all perfumes | JONEKEY" };

export default async function Shop() {
  const [perfumes, collections] = await Promise.all([getPerfumes(), getCollections()]);
  return (
    <main className="wrap">
      <h1>All perfumes</h1>
      <ShopGrid perfumes={perfumes} collections={collections} />
    </main>
  );
}
