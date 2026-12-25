export type Perfume = {
  slug: string;
  name: string;
  image: string; // transparent cut-out
  color: string; // flat card colour
  ink: string; // text colour on that card
  sizeMl: number;
  price: number; // PKR
  stock: number | null; // null hides the counter
  elite: boolean; // shown in the Elite display case
  collection: string; // Collection slug
  audience: "her" | "him" | "unisex";
  notes: { top: string[]; heart: string[]; base: string[] };
  tester: { sizeMl: number; price: number } | null;
};

export type Collection = { slug: string; lead: string; name: string; color: string; background: string };

// While true, the site shows a "sample data" bar.
export const isSample = true;

const collections: Collection[] = (
  [
    ["royal-oud", "The Royal", "OUD", "#2a211b"],
    ["jewels", "The Jewel", "TONES", "#2a0a22"],
    ["warm", "Amber and", "WOOD", "#4a2c1b"],
    ["signature", "Our", "SIGNATURES", "#451017"],
    ["for-her", "For", "HER", "#8a555c"],
    ["for-him", "For", "HIM", "#1d1d1f"],
  ] as const
).map(([slug, lead, name, color]) => ({ slug, lead, name, color, background: `/img/bg-${slug}.webp` }));

const light = "#f4ecdd";
const dark = "#1a130b";

// [slug, name, collection, price, stock, elite, colour, ink, top, heart, base]
type Row = [string, string, string, number, number, boolean, string, string, string, string, string];
const rows: Row[] = [
  ["oud-royale", "Oud Royale", "royal-oud", 7800, 6, true, "#1e5a48", light, "Saffron", "Rose", "Oud"],
  ["oud-sultan", "Oud Sultan", "royal-oud", 7500, 9, true, "#c8a252", dark, "Cinnamon", "Leather", "Oud"],
  ["oud-noir", "Oud Noir", "royal-oud", 7200, 4, true, "#6b1d2a", light, "Black pepper", "Incense", "Oud"],
  ["oud-blanc", "Oud Blanc", "royal-oud", 6900, 11, false, "#c9b48a", dark, "Cardamom", "Iris", "White oud"],
  ["emeraude", "Emeraude", "jewels", 5600, 8, true, "#d9ad3c", dark, "Green fig", "Jasmine", "Vetiver"],
  ["amethyste", "Améthyste", "jewels", 5600, 14, false, "#6a46b0", light, "Plum", "Violet", "Musk"],
  ["rouge", "Rouge", "jewels", 5400, 5, false, "#e9dccb", dark, "Raspberry", "Rose", "Amber"],
  ["azur", "Azur", "jewels", 4900, 18, false, "#d8c7a0", dark, "Bergamot", "Sea salt", "Cedar"],
  ["ambre-dore", "Ambre Doré", "warm", 5200, 10, false, "#1f4a52", light, "Orange peel", "Honey", "Amber"],
  ["santal", "Santal", "warm", 5200, 7, false, "#e4d3b6", dark, "Nutmeg", "Sandalwood", "Tonka"],
  ["elixir-amber", "Elixir Amber", "warm", 4800, 4, false, "#27533f", light, "Saffron", "Cinnamon", "Vanilla"],
  ["elixir", "Elixir", "signature", 4200, 7, true, "#c8a252", dark, "Cardamom", "Lavender", "Vetiver"],
  ["noir", "Noir", "signature", 4500, 12, false, "#8a2233", light, "Bergamot", "Damask rose", "Leather"],
  ["velour", "Velour", "signature", 4600, 9, false, "#d9ad3c", dark, "Cherry", "Peony", "Patchouli"],
  ["blanc", "Blanc", "signature", 4300, 15, false, "#2f4a68", light, "Pear", "White tea", "Musk"],
];

// Sample picks. Admin sets this per perfume.
const forHer = ["velour", "rouge", "amethyste", "blanc"];
const forHim = ["noir", "oud-sultan", "santal", "azur"];

const perfumes: Perfume[] = rows.map(([slug, name, collection, price, stock, elite, color, ink, top, heart, base]) => ({
  slug, name, collection, price, stock, elite, color, ink,
  image: `/img/p-${slug}.webp`,
  sizeMl: 50,
  audience: forHer.includes(slug) ? "her" : forHim.includes(slug) ? "him" : "unisex",
  notes: { top: [top], heart: [heart], base: [base] },
  tester: { sizeMl: 3, price: price >= 6000 ? 500 : 350 },
}));

// Copilot: replace these two bodies with Supabase queries. Keep the return types.
export async function getPerfumes(): Promise<Perfume[]> {
  return perfumes;
}
export async function getCollections(): Promise<Collection[]> {
  return collections;
}

export const rupees = (n: number) => `Rs ${n.toLocaleString("en-PK")}`;
export const stockLabel = (n: number | null) => (n === null ? "" : n === 0 ? "Sold out" : `${n} left`);
// "For her" and "For him" come from `audience`, so a perfume can be in two places.
export const inCollection = (p: Perfume, slug: string) => p.collection === slug || `for-${p.audience}` === slug;
