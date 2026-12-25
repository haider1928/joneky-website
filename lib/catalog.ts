export type Perfume = {
  slug: string;
  name: string;
  image: string; // transparent cut-out
  scene: string; // 3:4 card background with a plinth
  stand: number; // where the bottle stands, as a share of the scene height (0 to 1)
  ink: string; // text colour on the top of the scene
  sizeMl: number;
  price: number; // PKR
  stock: number | null; // null hides the counter
  elite: boolean; // shown in the Elite display case
  collection: string; // Collection slug
  audience: "her" | "him" | "unisex";
  feel: string; // one line about the scent
  lasts: string;
  notes: { top: string[]; heart: string[]; base: string[] };
  tester: { sizeMl: number; price: number } | null;
};

export type Collection = { slug: string; lead: string; name: string; color: string; background: string };

const collections: Collection[] = (
  [
    ["royal-oud", "The Royal", "OUD", "#2a211b"],
    ["jewels", "The Jewel", "TONES", "#2a0a22"],
    ["warm", "Amber and", "WOOD", "#4a2c1b"],
    ["for-her", "For", "HER", "#8a555c"],
    ["for-him", "For", "HIM", "#1d1d1f"],
  ] as const
).map(([slug, lead, name, color]) => ({ slug, lead, name, color, background: `/img/bg-${slug}.webp` }));

const light = "#f4ecdd";
const dark = "#1a130b";

// slug, name, collection, audience, price, stock, elite, stand, ink, lasts, top, heart, base, feel
type Row = [string, string, string, Perfume["audience"], number, number, boolean, number, string, string, string, string, string, string];
const rows: Row[] = [
  ["oud-royale", "Oud Royale", "royal-oud", "unisex", 7800, 6, true, 0.668, light, "10 to 12 hours", "Cardamom, Saffron", "Amber, Rose", "Oud, Patchouli", "Smoky oud with green cardamom and warm resin."],
  ["oud-sultan", "Oud Sultan", "royal-oud", "him", 7500, 9, true, 0.662, dark, "10 to 12 hours", "Saffron, Bergamot", "Amber, Leather", "Oud, Sandalwood", "Golden saffron and resin over dry oud."],
  ["oud-noir", "Oud Noir", "royal-oud", "him", 7200, 4, true, 0.688, light, "12 hours or more", "Black pepper, Incense", "Leather, Smoked woods", "Oud, Charred cedar", "Dark smoke, leather and burnt wood."],
  ["oud-blanc", "Oud Blanc", "royal-oud", "her", 6900, 11, false, 0.7, dark, "8 to 10 hours", "Jasmine, Bergamot", "White tea, Iris", "White oud, Musk", "Clean jasmine over pale, soft woods."],
  ["emeraude", "Emeraude", "jewels", "unisex", 5600, 8, true, 0.652, light, "6 to 8 hours", "Lime, Bergamot", "Green fig, Leaves", "Oakmoss, Vetiver", "Sharp lime that settles into wet green moss."],
  ["amethyste", "Améthyste", "jewels", "her", 5600, 14, true, 0.658, light, "7 to 9 hours", "Lavender, Plum", "Iris, Violet", "Musk, Amber", "Powdery iris and lavender with a soft finish."],
  ["rouge", "Rouge", "jewels", "her", 5400, 5, false, 0.642, light, "7 to 9 hours", "Raspberry, Pink pepper", "Rose, Red currant", "Patchouli, Woods", "Red berries and rose petals with a little spice."],
  ["azur", "Azur", "jewels", "him", 4900, 18, false, 0.645, light, "6 to 8 hours", "Lime, Sea salt", "Sage, Marine accord", "Driftwood, Musk", "Cold sea air, salt and fresh lime."],
  ["ambre-dore", "Ambre Doré", "warm", "unisex", 5200, 10, false, 0.66, light, "9 to 11 hours", "Orange peel, Honey", "Amber, Benzoin", "Vanilla, Sandalwood", "Honeyed amber and vanilla, warm and close."],
  ["santal", "Santal", "warm", "him", 5200, 7, false, 0.652, dark, "8 to 10 hours", "Cinnamon, Nutmeg", "Sandalwood, Cedar", "Tonka, Amber", "Creamy sandalwood with a stick of cinnamon."],
];

const perfumes: Perfume[] = rows.map(([slug, name, collection, audience, price, stock, elite, stand, ink, lasts, top, heart, base, feel]) => ({
  slug, name, collection, audience, price, stock, elite, stand, ink, lasts, feel,
  image: `/img/p-${slug}.webp`,
  scene: `/img/s-${slug}.webp`,
  sizeMl: 50,
  notes: { top: top.split(", "), heart: heart.split(", "), base: base.split(", ") },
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
