export type Perfume = {
  slug: string;
  name: string;
  image: string;
  color: string; // flat card colour, set per perfume
  sizeMl: number;
  price: number; // PKR
  stock: number | null; // null hides the counter
  notes: { top: string[]; heart: string[]; base: string[] };
  tester: { sizeMl: number; price: number; credit: number } | null; // null = no tester
};

// While true, the site shows a "sample data" bar.
export const isSample = true;

const sample: Perfume[] = [
  { slug: "noir", name: "Noir", image: "/img/noir.webp", color: "#5a1825", sizeMl: 50, price: 4500, stock: 12,
    notes: { top: ["Black pepper", "Bergamot"], heart: ["Damask rose", "Iris"], base: ["Oud", "Leather"] },
    tester: { sizeMl: 3, price: 350, credit: 350 } },
  { slug: "elixir", name: "Elixir", image: "/img/elixir.webp", color: "#1f3a34", sizeMl: 50, price: 4200, stock: 7,
    notes: { top: ["Cardamom", "Grapefruit"], heart: ["Lavender", "Geranium"], base: ["Vetiver", "Cedar"] },
    tester: { sizeMl: 3, price: 300, credit: 300 } },
  { slug: "elixir-amber", name: "Elixir Amber", image: "/img/elixir-amber.webp", color: "#7a4a17", sizeMl: 50, price: 4800, stock: 4,
    notes: { top: ["Saffron", "Orange peel"], heart: ["Cinnamon", "Jasmine"], base: ["Amber", "Vanilla"] },
    tester: null },
];

// Copilot: replace the body with a Supabase query. Keep the return type.
export async function getPerfumes(): Promise<Perfume[]> {
  return sample;
}

export const rupees = (n: number) => `Rs ${n.toLocaleString("en-PK")}`;
