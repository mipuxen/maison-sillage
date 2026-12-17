// Savat va buyurtma turlari / Basket and order types

export interface BasketItem {
  productId: string;
  size: string;
  quantity: number;
}

// Burak'dagidek uch holat / Three states, like Burak:
// PAUSE = to'lanmagan / not paid, PROCESS = yo'lda / on the way, FINISH = yetkazildi / delivered
export type OrderStatus = "PAUSE" | "PROCESS" | "FINISH";

export interface OrderItem {
  productId: string;
  size: string;
  quantity: number;
  price: number; // buyurtma paytidagi narx / price at order time
}

export interface Order {
  id: string;
  items: OrderItem[];
  productsTotal: number;
  delivery: number;
  status: OrderStatus;
  createdAt: string;
}
