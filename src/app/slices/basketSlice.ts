import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { BasketItem } from "../../lib/types/order";

const MAX_QTY = 9; // bitta o'lchamdan ko'pi bilan / max per size

interface BasketState {
  items: BasketItem[];
}

const initialState: BasketState = { items: [] };

// Bir xil mahsulot + bir xil o'lcham = bitta qator / same product + same size = one line
const same = (a: BasketItem, productId: string, size: string) =>
  a.productId === productId && a.size === size;

const basketSlice = createSlice({
  name: "basket",
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<{ productId: string; size: string }>) {
      const { productId, size } = action.payload;
      const found = state.items.find((i) => same(i, productId, size));
      if (found) found.quantity = Math.min(MAX_QTY, found.quantity + 1);
      else state.items.push({ productId, size, quantity: 1 });
    },
    increase(state, action: PayloadAction<{ productId: string; size: string }>) {
      const found = state.items.find((i) => same(i, action.payload.productId, action.payload.size));
      if (found) found.quantity = Math.min(MAX_QTY, found.quantity + 1);
    },
    // 1 dan kichik bo'lsa qatorni o'chiradi / removes the line when it goes below 1
    decrease(state, action: PayloadAction<{ productId: string; size: string }>) {
      const { productId, size } = action.payload;
      const found = state.items.find((i) => same(i, productId, size));
      if (!found) return;
      if (found.quantity > 1) found.quantity -= 1;
      else state.items = state.items.filter((i) => !same(i, productId, size));
    },
    removeItem(state, action: PayloadAction<{ productId: string; size: string }>) {
      const { productId, size } = action.payload;
      state.items = state.items.filter((i) => !same(i, productId, size));
    },
    clearBasket(state) {
      state.items = [];
    },
  },
});

export const { addItem, increase, decrease, removeItem, clearBasket } = basketSlice.actions;
export default basketSlice.reducer;
