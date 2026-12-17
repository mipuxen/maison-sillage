import { asset } from "./products";
import { L, Loc } from "../i18n/loc";

// Burak'dagi "Active Users" o'rniga / Instead of Burak's "Active Users".
// Hammasi collector, ba'zilari investor ham / everyone is a collector, some are investors too.
// Tartib sarflangan pulga qarab avtomatik / order follows money spent automatically.

export interface Collector {
  nick: string;
  spent: number; // USD
  pairs: number;
  investor?: boolean;
  note: Loc<string>;
  image?: string;
  tone: string; // rasm bo'lmasa fon rangi / background when there is no photo
}

export const collectors: Collector[] = [
  {
    nick: "Justin",
    spent: 98420,
    pairs: 642,
    investor: true,
    note: L(
      "First in line for every drop. The biggest wall in our book.",
      "Har bir dropda birinchi navbatda. Bizdagi eng katta kolleksiya.",
      "모든 드롭의 첫 번째 손님. 우리 기록상 가장 큰 컬렉션.",
      "Первый в очереди на каждый дроп. Самая большая коллекция у нас.",
    ),
    image: asset("/img/collectors/justin.webp"),
    tone: "#7d8b74",
  },
  {
    nick: "Martin",
    spent: 86750,
    pairs: 571,
    investor: true,
    note: L(
      "Backed the store from day one and never misses a release.",
      "Doʻkonni birinchi kundan qoʻllab-quvvatlagan, birorta relizni oʻtkazib yubormaydi.",
      "첫날부터 스토어를 후원했고 출시를 한 번도 놓친 적이 없습니다.",
      "Поддерживает магазин с первого дня и не пропускает ни одного релиза.",
    ),
    image: asset("/img/collectors/martin.webp"),
    tone: "#52525b",
  },
  {
    nick: "Bruce",
    spent: 65300,
    pairs: 438,
    note: L(
      "Runner fan. Owns the P-6000 in every colour we ever stocked.",
      "Yugurish modellari ishqibozi. Bizdagi P-6000 ning barcha ranglari unda bor.",
      "러너 마니아. 우리가 들여온 P-6000을 모든 컬러로 가지고 있습니다.",
      "Фанат раннеров. У него P-6000 всех цветов, что у нас были.",
    ),
    image: asset("/img/collectors/bruce.webp"),
    tone: "#232323",
  },
  {
    nick: "Steve",
    spent: 52180,
    pairs: 351,
    note: L(
      "Court classics only. Dunk Low on repeat since the first drop.",
      "Faqat kort klassikasi. Birinchi dropdan beri Dunk Low ni qayta-qayta oladi.",
      "코트 클래식만 고집. 첫 드롭부터 Dunk Low만 계속 삽니다.",
      "Только классика корта. С первого дропа берёт Dunk Low снова и снова.",
    ),
    image: asset("/img/collectors/steve.webp"),
    tone: "#6c7a96",
  },
];
