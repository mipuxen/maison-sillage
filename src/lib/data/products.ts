import { Category, Product } from "../types/product";
import { L } from "../i18n/loc";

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
    color: L("Tan / Navy", "Jigarrang / Toʻq koʻk", "탠 / 네이비", "Бежевый / Тёмно-синий"), category: "LIFESTYLE", views: 312, addedAt: "2026-09-02",
    desc: L("A 1972 running icon in tan leather with a navy swoosh.", "Toʻq koʻk belgili jigarrang charmdagi 1972-yilgi yugurish ikonasi.", "네이비 스우시를 더한 탠 가죽의 1972년 러닝 아이콘.", "Беговая икона 1972 года из бежевой кожи с тёмно-синим свушем."),
    materials: L(["Upper: smooth leather", "Sole: herringbone rubber, wedge midsole"], ["Ustki qism: silliq charm", "Taglik: archasimon naqshli kauchuk, ponasimon oʻrta taglik"], ["갑피: 스무스 가죽", "솔: 헤링본 고무, 웨지 미드솔"], ["Верх: гладкая кожа", "Подошва: резина с узором «ёлочка», клиновидная промежуточная подошва"]),
  },
  {
    id: "nb-204l", brand: "New Balance", name: "204L", price: 130, images: 6,
    color: L("Silver / White", "Kumushrang / Oq", "실버 / 화이트", "Серебристый / Белый"), category: "RUNNING", views: 268, addedAt: "2026-12-01",
    desc: L("Metallic overlays on breathable mesh, in an early-2000s runner shape.", "Nafas oluvchi toʻr ustida metall rang qoplamalar, 2000-yillar boshi uslubida.", "통기성 메시 위 메탈릭 오버레이, 2000년대 초 러너 실루엣.", "Металлизированные накладки на дышащей сетке в силуэте раннера начала 2000-х."),
    materials: L(["Upper: mesh with synthetic overlays", "Sole: EVA midsole, rubber outsole"], ["Ustki qism: sintetik qoplamali toʻr", "Taglik: EVA oʻrta taglik, kauchuk tashqi taglik"], ["갑피: 합성 오버레이 메시", "솔: EVA 미드솔, 고무 아웃솔"], ["Верх: сетка с синтетическими накладками", "Подошва: промежуточная из EVA, резиновая внешняя"]),
  },
  {
    id: "nb-471", brand: "New Balance", name: "471", price: 120, images: 4,
    color: L("Grey / Cream", "Kulrang / Krem", "그레이 / 크림", "Серый / Кремовый"), category: "LIFESTYLE", views: 190, addedAt: "2026-10-14",
    desc: L("Hairy suede and open knit on a gum sole.", "Tukli zamsh va ochiq toʻqima, kauchuk taglikda.", "헤어리 스웨이드와 오픈 니트, 검 솔.", "Ворсистая замша и открытый трикотаж на каучуковой подошве."),
    materials: L(["Upper: suede and knit mesh", "Sole: gum rubber, wave tread"], ["Ustki qism: zamsh va toʻqima toʻr", "Taglik: tabiiy kauchuk, toʻlqinsimon protektor"], ["갑피: 스웨이드, 니트 메시", "솔: 검 고무, 웨이브 트레드"], ["Верх: замша и трикотажная сетка", "Подошва: натуральный каучук, волнистый протектор"]),
  },
  {
    id: "nike-dunk-low", brand: "Nike", name: "Dunk Low", price: 120, images: 3,
    color: L("White / Black", "Oq / Qora", "화이트 / 블랙", "Белый / Чёрный"), category: "COURT", views: 405, addedAt: "2026-08-20",
    desc: L("The two-tone basketball classic in smooth leather.", "Silliq charmdagi ikki rangli basketbol klassikasi.", "매끈한 가죽의 투톤 농구화 클래식.", "Двухцветная баскетбольная классика из гладкой кожи."),
    materials: L(["Upper: leather", "Sole: rubber cupsole"], ["Ustki qism: charm", "Taglik: kauchuk kosasimon taglik"], ["갑피: 가죽", "솔: 고무 컵솔"], ["Верх: кожа", "Подошва: резиновая кап-подошва"]),
  },
  {
    id: "nike-p6000-bronze", brand: "Nike", name: "P-6000", price: 120, images: 5,
    color: L("Phantom / Bronze", "Sutrang / Bronza", "팬텀 / 브론즈", "Фантом / Бронза"), category: "RUNNING", views: 287, addedAt: "2026-11-28",
    desc: L("Layered mesh with bronze accents on a stacked midsole.", "Qatlamli toʻr va bronza rang detallar, baland oʻrta taglik.", "레이어드 메시와 브론즈 포인트, 두툼한 미드솔.", "Многослойная сетка с бронзовыми акцентами на высокой подошве."),
    materials: L(["Upper: mesh with synthetic overlays", "Sole: foam midsole, rubber outsole"], ["Ustki qism: sintetik qoplamali toʻr", "Taglik: koʻpik oʻrta taglik, kauchuk tashqi taglik"], ["갑피: 합성 오버레이 메시", "솔: 폼 미드솔, 고무 아웃솔"], ["Верх: сетка с синтетическими накладками", "Подошва: пенная промежуточная, резиновая внешняя"]),
  },
  {
    id: "lacoste-lerond-black", brand: "Lacoste", name: "Lerond Set", price: 100, images: 5,
    color: L("Black / Gold", "Qora / Oltinrang", "블랙 / 골드", "Чёрный / Золотой"), category: "COURT", views: 154, addedAt: "2026-09-30",
    desc: L("Tonal black leather with a gold crocodile.", "Oltin rang timsohli toʻliq qora charm.", "골드 크로커다일을 더한 올블랙 가죽.", "Чёрная кожа в тон с золотым крокодилом."),
    materials: L(["Upper: leather", "Sole: rubber cupsole"], ["Ustki qism: charm", "Taglik: kauchuk kosasimon taglik"], ["갑피: 가죽", "솔: 고무 컵솔"], ["Верх: кожа", "Подошва: резиновая кап-подошва"]),
  },
  {
    id: "asics-gel-kahana-8", brand: "ASICS", name: "Gel-Kahana 8", price: 95, images: 1,
    color: L("White / Navy", "Oq / Toʻq koʻk", "화이트 / 네이비", "Белый / Тёмно-синий"), category: "RUNNING", views: 121, addedAt: "2026-10-02",
    desc: L("A trail-ready tread with GEL cushioning.", "GEL yumshatgichli, togʻ yoʻllariga mos protektor.", "GEL 쿠셔닝을 갖춘 트레일 트레드.", "Трейловый протектор с амортизацией GEL."),
    materials: L(["Upper: mesh with synthetic overlays", "Sole: GEL cushioning, trail rubber outsole"], ["Ustki qism: sintetik qoplamali toʻr", "Taglik: GEL yumshatgich, protektorli kauchuk"], ["갑피: 합성 오버레이 메시", "솔: GEL 쿠셔닝, 트레일 고무 아웃솔"], ["Верх: сетка с синтетическими накладками", "Подошва: амортизация GEL, трейловая резина"]),
  },
  {
    id: "selection-oxford-noir", brand: "Sélection", name: "Oxford Noir", price: 240, images: 1,
    color: L("Black leather", "Qora charm", "블랙 가죽", "Чёрная кожа"), category: "FORMAL", views: 98, addedAt: "2026-07-11",
    desc: L("A cap-toe oxford in soft black leather.", "Yumshoq qora charmdan, uchi qoplamali oksford tufli.", "부드러운 블랙 가죽의 캡토 옥스퍼드.", "Оксфорды с носком-кэпом из мягкой чёрной кожи."),
    materials: L(["Upper: calf leather", "Sole: leather, rubber heel"], ["Ustki qism: buzoq charmi", "Taglik: charm, kauchuk poshna"], ["갑피: 송아지 가죽", "솔: 가죽, 고무 힐"], ["Верх: телячья кожа", "Подошва: кожа, резиновый каблук"]),
  },
  {
    id: "descente-cochiro-25", brand: "Descente", name: "Cochiro 25", price: 95, images: 4,
    color: L("White / Black", "Oq / Qora", "화이트 / 블랙", "Белый / Чёрный"), category: "TRAINING", views: 87, addedAt: "2026-11-05",
    desc: L("A triple-strap turf trainer on a studded rubber sole.", "Uch tasmali, tishli kauchuk taglikli sunʼiy maysa krossovkasi.", "트리플 스트랩과 스터드 고무 솔의 인조잔디화.", "Тренировочные кроссовки на трёх липучках с шипованной подошвой."),
    materials: L(["Upper: synthetic leather and mesh", "Sole: phylon midsole, rubber studs"], ["Ustki qism: sunʼiy charm va toʻr", "Taglik: filon oʻrta taglik, kauchuk tishlar"], ["갑피: 합성 가죽, 메시", "솔: 파일론 미드솔, 고무 스터드"], ["Верх: синтетическая кожа и сетка", "Подошва: промежуточная из филона, резиновые шипы"]),
  },
  {
    id: "lacoste-lerond-white", brand: "Lacoste", name: "Lerond Set", price: 100, images: 5,
    color: L("White / Green", "Oq / Yashil", "화이트 / 그린", "Белый / Зелёный"), category: "COURT", views: 176, addedAt: "2026-09-30",
    desc: L("A clean white court shoe with a green heel tab.", "Yashil tovon detalli toza oq kort krossovkasi.", "그린 힐 탭의 깔끔한 화이트 코트화.", "Чистые белые кеды с зелёным язычком на пятке."),
    materials: L(["Upper: leather", "Sole: rubber cupsole"], ["Ustki qism: charm", "Taglik: kauchuk kosasimon taglik"], ["갑피: 가죽", "솔: 고무 컵솔"], ["Верх: кожа", "Подошва: резиновая кап-подошва"]),
  },
  {
    id: "nike-p6000-white", brand: "Nike", name: "P-6000", price: 115, images: 1,
    color: L("White / Black", "Oq / Qora", "화이트 / 블랙", "Белый / Чёрный"), category: "RUNNING", views: 233, addedAt: "2026-10-21",
    desc: L("A 2000s running silhouette in crisp white and black.", "Oq-qora ranglardagi 2000-yillar yugurish siluyeti.", "선명한 화이트와 블랙의 2000년대 러닝 실루엣.", "Беговой силуэт 2000-х в чистом белом и чёрном."),
    materials: L(["Upper: mesh with synthetic overlays", "Sole: foam midsole, rubber outsole"], ["Ustki qism: sintetik qoplamali toʻr", "Taglik: koʻpik oʻrta taglik, kauchuk tashqi taglik"], ["갑피: 합성 오버레이 메시", "솔: 폼 미드솔, 고무 아웃솔"], ["Верх: сетка с синтетическими накладками", "Подошва: пенная промежуточная, резиновая внешняя"]),
  },
  {
    id: "asics-gel-1130", brand: "ASICS", name: "Gel-1130", price: 100, images: 1,
    color: L("Black / Silver", "Qora / Kumushrang", "블랙 / 실버", "Чёрный / Серебристый"), category: "RUNNING", views: 199, addedAt: "2026-12-08",
    desc: L("Black mesh with silver stripes, in a late-2000s runner shape.", "Kumush chiziqli qora toʻr, 2000-yillar oxiri uslubida.", "실버 스트라이프의 블랙 메시, 2000년대 후반 러너 실루엣.", "Чёрная сетка с серебристыми полосами в силуэте конца 2000-х."),
    materials: L(["Upper: mesh with synthetic overlays", "Sole: GEL cushioning, rubber outsole"], ["Ustki qism: sintetik qoplamali toʻr", "Taglik: GEL yumshatgich, kauchuk tashqi taglik"], ["갑피: 합성 오버레이 메시", "솔: GEL 쿠셔닝, 고무 아웃솔"], ["Верх: сетка с синтетическими накладками", "Подошва: амортизация GEL, резиновая внешняя"]),
  },
  {
    id: "selection-caramel", brand: "Sélection", name: "Caramel", price: 150, images: 1,
    color: L("Tan / White", "Jigarrang / Oq", "탠 / 화이트", "Карамельный / Белый"), category: "FORMAL", views: 76, addedAt: "2026-08-03",
    desc: L("Textured tan leather on a white cupsole.", "Oq taglikdagi naqshli jigarrang charm.", "화이트 컵솔 위의 텍스처드 탠 가죽.", "Фактурная карамельная кожа на белой кап-подошве."),
    materials: L(["Upper: textured leather", "Sole: rubber cupsole"], ["Ustki qism: naqshli charm", "Taglik: kauchuk kosasimon taglik"], ["갑피: 텍스처드 가죽", "솔: 고무 컵솔"], ["Верх: фактурная кожа", "Подошва: резиновая кап-подошва"]),
  },
  {
    id: "everlast-core", brand: "Everlast", name: "Core", price: 80, images: 3,
    color: L("White", "Oq", "화이트", "Белый"), category: "TRAINING", views: 64, addedAt: "2026-11-12",
    desc: L("A high-top boxing shoe with an ankle strap.", "Toʻpiq tasmali baland boks poyabzali.", "발목 스트랩을 갖춘 하이탑 복싱화.", "Высокие боксёрки с ремешком на щиколотке."),
    materials: L(["Upper: synthetic leather and mesh", "Sole: thin grip rubber"], ["Ustki qism: sunʼiy charm va toʻr", "Taglik: yupqa, sirpanmaydigan kauchuk"], ["갑피: 합성 가죽, 메시", "솔: 얇은 그립 고무"], ["Верх: синтетическая кожа и сетка", "Подошва: тонкая цепкая резина"]),
  },
  {
    id: "slazenger-resilient", brand: "Slazenger", name: "Resilient", price: 75, images: 1,
    color: L("Silver / Grey", "Kumushrang / Kulrang", "실버 / 그레이", "Серебристый / Серый"), category: "RUNNING", views: 58, addedAt: "2026-12-12",
    desc: L("Chrome overlays on a cushioned chunky sole.", "Xrom rang qoplamalar va yumshoq qalin taglik.", "크롬 오버레이와 쿠셔닝 청키 솔.", "Хромированные накладки на массивной мягкой подошве."),
    materials: L(["Upper: mesh and synthetic overlays", "Sole: cushioned EVA"], ["Ustki qism: toʻr va sintetik qoplamalar", "Taglik: yumshoq EVA"], ["갑피: 메시, 합성 오버레이", "솔: 쿠셔닝 EVA"], ["Верх: сетка и синтетические накладки", "Подошва: мягкая EVA"]),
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
