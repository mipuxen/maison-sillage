import { Category, Product } from "../types/product";

// Hozircha backend yo'q, shuning uchun mahsulotlar shu yerda.
// No backend yet, so the products live here. Later this comes from the API.

export const SIZES = ["38", "39", "40", "41", "42", "43", "44", "45"];

export const CATEGORIES: Category[] = [
  "RUNNING",
  "LIFESTYLE",
  "COURT",
  "TRAINING",
  "FORMAL",
];

export const DELIVERY_FREE_FROM = 150; // shu summadan yuqori bepul / free above this
export const DELIVERY_COST = 8;

export const products: Product[] = [
  {
    id: "nike-cortez", brand: "Nike", name: "Cortez", price: 110, images: 5,
    color: "Tan / Navy", category: "LIFESTYLE", views: 312, addedAt: "2026-09-02",
    desc: "A 1972 running icon in tan leather with a navy swoosh.",
    materials: ["Upper: smooth leather", "Sole: herringbone rubber, wedge midsole"],
  },
  {
    id: "nb-204l", brand: "New Balance", name: "204L", price: 130, images: 6,
    color: "Silver / White", category: "RUNNING", views: 268, addedAt: "2026-12-01",
    desc: "Metallic overlays on breathable mesh, in an early-2000s runner shape.",
    materials: ["Upper: mesh with synthetic overlays", "Sole: EVA midsole, rubber outsole"],
  },
  {
    id: "nb-471", brand: "New Balance", name: "471", price: 120, images: 4,
    color: "Grey / Cream", category: "LIFESTYLE", views: 190, addedAt: "2026-10-14",
    desc: "Hairy suede and open knit on a gum sole.",
    materials: ["Upper: suede and knit mesh", "Sole: gum rubber, wave tread"],
  },
  {
    id: "nike-dunk-low", brand: "Nike", name: "Dunk Low", price: 120, images: 3,
    color: "White / Black", category: "COURT", views: 405, addedAt: "2026-08-20",
    desc: "The two-tone basketball classic in smooth leather.",
    materials: ["Upper: leather", "Sole: rubber cupsole"],
  },
  {
    id: "nike-p6000-bronze", brand: "Nike", name: "P-6000", price: 120, images: 5,
    color: "Phantom / Bronze", category: "RUNNING", views: 287, addedAt: "2026-11-28",
    desc: "Layered mesh with bronze accents on a stacked midsole.",
    materials: ["Upper: mesh with synthetic overlays", "Sole: foam midsole, rubber outsole"],
  },
  {
    id: "lacoste-lerond-black", brand: "Lacoste", name: "Lerond Set", price: 100, images: 5,
    color: "Black / Gold", category: "COURT", views: 154, addedAt: "2026-09-30",
    desc: "Tonal black leather with a gold crocodile.",
    materials: ["Upper: leather", "Sole: rubber cupsole"],
  },
  {
    id: "asics-gel-kahana-8", brand: "ASICS", name: "Gel-Kahana 8", price: 95, images: 1,
    color: "White / Navy", category: "RUNNING", views: 121, addedAt: "2026-10-02",
    desc: "A trail-ready tread with GEL cushioning.",
    materials: ["Upper: mesh with synthetic overlays", "Sole: GEL cushioning, trail rubber outsole"],
  },
  {
    id: "selection-oxford-noir", brand: "Sélection", name: "Oxford Noir", price: 240, images: 1,
    color: "Black leather", category: "FORMAL", views: 98, addedAt: "2026-07-11",
    desc: "A cap-toe oxford in soft black leather.",
    materials: ["Upper: calf leather", "Sole: leather, rubber heel"],
  },
  {
    id: "descente-cochiro-25", brand: "Descente", name: "Cochiro 25", price: 95, images: 4,
    color: "White / Black", category: "TRAINING", views: 87, addedAt: "2026-11-05",
    desc: "A triple-strap turf trainer on a studded rubber sole.",
    materials: ["Upper: synthetic leather and mesh", "Sole: phylon midsole, rubber studs"],
  },
  {
    id: "lacoste-lerond-white", brand: "Lacoste", name: "Lerond Set", price: 100, images: 5,
    color: "White / Green", category: "COURT", views: 176, addedAt: "2026-09-30",
    desc: "A clean white court shoe with a green heel tab.",
    materials: ["Upper: leather", "Sole: rubber cupsole"],
  },
  {
    id: "nike-p6000-white", brand: "Nike", name: "P-6000", price: 115, images: 1,
    color: "White / Black", category: "RUNNING", views: 233, addedAt: "2026-10-21",
    desc: "A 2000s running silhouette in crisp white and black.",
    materials: ["Upper: mesh with synthetic overlays", "Sole: foam midsole, rubber outsole"],
  },
  {
    id: "asics-gel-1130", brand: "ASICS", name: "Gel-1130", price: 100, images: 1,
    color: "Black / Silver", category: "RUNNING", views: 199, addedAt: "2026-12-08",
    desc: "Black mesh with silver stripes, in a late-2000s runner shape.",
    materials: ["Upper: mesh with synthetic overlays", "Sole: GEL cushioning, rubber outsole"],
  },
  {
    id: "selection-caramel", brand: "Sélection", name: "Caramel", price: 150, images: 1,
    color: "Tan / White", category: "FORMAL", views: 76, addedAt: "2026-08-03",
    desc: "Textured tan leather on a white cupsole.",
    materials: ["Upper: textured leather", "Sole: rubber cupsole"],
  },
  {
    id: "everlast-core", brand: "Everlast", name: "Core", price: 80, images: 3,
    color: "White", category: "TRAINING", views: 64, addedAt: "2026-11-12",
    desc: "A high-top boxing shoe with an ankle strap.",
    materials: ["Upper: synthetic leather and mesh", "Sole: thin grip rubber"],
  },
  {
    id: "slazenger-resilient", brand: "Slazenger", name: "Resilient", price: 75, images: 1,
    color: "Silver / Grey", category: "RUNNING", views: 58, addedAt: "2026-12-12",
    desc: "Chrome overlays on a cushioned chunky sole.",
    materials: ["Upper: mesh and synthetic overlays", "Sole: cushioned EVA"],
  },
];

// Tez topish uchun / quick lookup by id
export const productById: Record<string, Product> = Object.fromEntries(
  products.map((p) => [p.id, p]),
);

// PUBLIC_URL: lokalda "", GitHub Pages'da "/maison-sillage" / "" locally, "/maison-sillage" on GitHub Pages
export const asset = (path: string) => `${process.env.PUBLIC_URL}${path}`;

export const imageUrl = (id: string, n = 1) => asset(`/shoes/${id}/${n}.webp`);

export const fullName = (p: Product) => `${p.brand} ${p.name}`;

// Eng oxirgi qo'shilgan 4 tadan biri / one of the 4 most recently added
export const isNew = (p: Product) =>
  products
    .slice()
    .sort((a, b) => b.addedAt.localeCompare(a.addedAt))
    .slice(0, 4)
    .some((x) => x.id === p.id);
