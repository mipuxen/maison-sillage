import { asset } from "./products";
import { L } from "../i18n/loc";

// "Drops" bo'limi uchun (Burak'dagi Events) / For the "Drops" section (Burak's Events)

export const plans = [
  {
    title: L("Friday Drop", "Juma drop", "금요일 드롭", "Пятничный дроп"),
    desc: L(
      "Every Friday a new pair lands on the wall. First 20 orders ship free.",
      "Har juma devorga yangi juft chiqadi. Dastlabki 20 buyurtma bepul yetkaziladi.",
      "매주 금요일 새 켤레가 월에 올라옵니다. 선착순 20건 무료 배송.",
      "Каждую пятницу на стене новая пара. Первые 20 заказов с бесплатной доставкой.",
    ),
    author: "Sillage Studio",
    date: L("Every Friday", "Har juma", "매주 금요일", "Каждую пятницу"),
    location: L("Seoul, Seongsu", "Seul, Seongsu", "서울 성수", "Сеул, Сонсу"),
    img: asset("/shoes/nike-p6000-bronze/2.webp"),
  },
  {
    title: L("Runner Week", "Yuguruvchilar haftaligi", "러너 위크", "Неделя раннеров"),
    desc: L(
      "Early-2000s runners from New Balance and ASICS, side by side.",
      "New Balance va ASICS'ning 2000-yillar boshidagi yugurish modellari yonma-yon.",
      "New Balance와 ASICS의 2000년대 초 러너를 나란히.",
      "Раннеры начала 2000-х от New Balance и ASICS бок о бок.",
    ),
    author: "Sillage Studio",
    date: L("Dec 22 – 28", "22 – 28 dekabr", "12월 22일 – 28일", "22 – 28 декабря"),
    location: L("Seoul, Seongsu", "Seul, Seongsu", "서울 성수", "Сеул, Сонсу"),
    img: asset("/shoes/nb-204l/2.webp"),
  },
  {
    title: L("Court Classics", "Kort klassikasi", "코트 클래식", "Классика корта"),
    desc: L(
      "Dunk Low and Lerond in one room. Try both, keep one.",
      "Dunk Low va Lerond bitta xonada. Ikkalasini kiyib koʻring, bittasini oling.",
      "Dunk Low와 Lerond를 한자리에서. 둘 다 신어 보고 하나를 고르세요.",
      "Dunk Low и Lerond в одном зале. Примерьте обе, оставьте одну.",
    ),
    author: "Sillage Studio",
    date: L("Jan 5", "5 yanvar", "1월 5일", "5 января"),
    location: L("Busan, Jeonpo", "Pusan, Jeonpo", "부산 전포", "Пусан, Чонпо"),
    img: asset("/shoes/nike-dunk-low/2.webp"),
  },
  {
    title: L("Leather Care Night", "Charm parvarishi kechasi", "가죽 케어 나이트", "Вечер ухода за кожей"),
    desc: L(
      "Bring your pair, we clean and condition it while you wait.",
      "Juftingizni olib keling, kutib turganingizda tozalab, parvarishlab beramiz.",
      "신발을 가져오시면 기다리는 동안 세척하고 관리해 드립니다.",
      "Приносите свою пару — почистим и обработаем, пока вы ждёте.",
    ),
    author: "Sillage Studio",
    date: L("Jan 16", "16 yanvar", "1월 16일", "16 января"),
    location: L("Seoul, Seongsu", "Seul, Seongsu", "서울 성수", "Сеул, Сонсу"),
    img: asset("/shoes/nike-cortez/3.webp"),
  },
];
