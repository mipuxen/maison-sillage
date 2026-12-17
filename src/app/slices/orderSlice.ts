import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Order, OrderItem } from "../../lib/types/order";

interface OrderState {
  orders: Order[];
}

const initialState: OrderState = { orders: [] };

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    // Savatdan yangi buyurtma (PAUSE holatida) / New order from the basket (starts as PAUSE)
    createOrder(
      state,
      action: PayloadAction<{ items: OrderItem[]; productsTotal: number; delivery: number }>,
    ) {
      state.orders.unshift({
        id: `SL-${Date.now().toString().slice(-6)}`,
        ...action.payload,
        status: "PAUSE",
        createdAt: new Date().toISOString(),
      });
    },
    // To'lov: PAUSE -> PROCESS / payment
    payOrder(state, action: PayloadAction<string>) {
      const o = state.orders.find((x) => x.id === action.payload);
      if (o && o.status === "PAUSE") o.status = "PROCESS";
    },
    // Yetib keldi: PROCESS -> FINISH / delivered
    finishOrder(state, action: PayloadAction<string>) {
      const o = state.orders.find((x) => x.id === action.payload);
      if (o && o.status === "PROCESS") o.status = "FINISH";
    },
    // Faqat PAUSE holatida bekor qilinadi / can cancel only while paused
    cancelOrder(state, action: PayloadAction<string>) {
      state.orders = state.orders.filter(
        (x) => !(x.id === action.payload && x.status === "PAUSE"),
      );
    },
    clearOrders(state) {
      state.orders = [];
    },
  },
});

export const { createOrder, payOrder, finishOrder, cancelOrder, clearOrders } =
  orderSlice.actions;
export default orderSlice.reducer;
