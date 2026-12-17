import { asset } from "./products";

// Burak'dagi "Active Users" o'rniga / Instead of Burak's "Active Users".
// Hammasi collector, ba'zilari investor ham / everyone is a collector, some are investors too.
// Tartib sarflangan pulga qarab avtomatik / order follows money spent automatically.

export interface Collector {
  nick: string;
  spent: number; // USD
  pairs: number;
  investor?: boolean;
  note: string;
  image?: string;
  tone: string; // rasm bo'lmasa fon rangi / background when there is no photo
}

export const collectors: Collector[] = [
  {
    nick: "Justin",
    spent: 98420,
    pairs: 642,
    investor: true,
    note: "First in line for every drop. The biggest wall in our book.",
    image: asset("/img/collectors/justin.webp"),
    tone: "#7d8b74",
  },
  {
    nick: "Martin",
    spent: 86750,
    pairs: 571,
    investor: true,
    note: "Backed the store from day one and never misses a release.",
    image: asset("/img/collectors/martin.webp"),
    tone: "#c9a26b",
  },
  {
    nick: "Bruce",
    spent: 65300,
    pairs: 438,
    note: "Runner fan. Owns the P-6000 in every colour we ever stocked.",
    image: asset("/img/collectors/bruce.webp"),
    tone: "#232323",
  },
  {
    nick: "Steve",
    spent: 52180,
    pairs: 351,
    note: "Court classics only. Dunk Low on repeat since the first drop.",
    image: asset("/img/collectors/steve.webp"),
    tone: "#6c7a96",
  },
];
