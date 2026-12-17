import { DELIVERY_COST, DELIVERY_FREE_FROM, productById } from "./data/products";
import { BasketItem } from "./types/order";

export const money = (n: number) => `$${n.toLocaleString("en-US")}`;

// Savat hisob-kitobi / basket totals: count, products sum, delivery, total
export function basketTotals(items: BasketItem[]) {
  let count = 0;
  let productsTotal = 0;
  for (const item of items) {
    const p = productById[item.productId];
    if (!p) continue;
    count += item.quantity;
    productsTotal += item.quantity * p.price; // ko'paytirish / multiply
  }
  // bepul chegaradan katta bo'lsa 0 / 0 if bigger than the free limit
  const delivery =
    productsTotal === 0 || productsTotal >= DELIVERY_FREE_FROM ? 0 : DELIVERY_COST;
  return { count, productsTotal, delivery, total: productsTotal + delivery };
}

export const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
