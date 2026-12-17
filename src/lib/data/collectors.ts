import { asset } from "./products";

// Burak'dagi "Active Users" o'rniga / Instead of Burak's "Active Users".
// Eng ko'p pul sarflaganlar bo'yicha tartib / ranked by money spent.
// Rasm bo'lmasa bosh harf va rang chiziladi / no photo: initials on a colour.

export interface Collector {
  nick: string;
  spent: number; // USD
  pairs: number;
  badge?: string;
  note: string;
  image?: string;
  tone: string;
}

export const collectors: Collector[] = [
  {
    nick: "Justin",
    spent: 12480,
    pairs: 96,
    badge: "Investor",
    note: "First in line for every drop. The biggest wall in our book.",
    image: asset("/img/collectors/justin.webp"),
    tone: "#7d8b74",
  },
  {
    nick: "Martin",
    spent: 10950,
    pairs: 84,
    badge: "Investor",
    note: "Backed the store from day one and never misses a release.",
    image: asset("/img/collectors/martin.webp"),
    tone: "#c9a26b",
  },
  {
    nick: "Bruce",
    spent: 4320,
    pairs: 37,
    note: "Runner fan, P-6000 in every colour.",
    // rasm keyin qo'shiladi / photo comes later: /img/collectors/bruce.webp
    tone: "#232323",
  },
  {
    nick: "Steve",
    spent: 3870,
    pairs: 31,
    note: "Court classics only. Dunk Low on repeat.",
    image: asset("/img/collectors/steve.webp"),
    tone: "#6c7a96",
  },
];
