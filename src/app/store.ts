import { configureStore, ThunkAction, Action } from "@reduxjs/toolkit";
import reduxLogger from "redux-logger";
import basketReducer from "./slices/basketSlice";
import orderReducer from "./slices/orderSlice";
import memberReducer from "./slices/memberSlice";

const STORAGE_KEY = "sillage-react-state";

// Brauzerdan oldingi holatni o'qish / read the saved state from the browser
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : undefined;
  } catch {
    return undefined;
  }
}

export const store = configureStore({
  middleware: (getDefaultMiddleware) =>
    process.env.NODE_ENV === "development"
      ? // @ts-ignore
        getDefaultMiddleware().concat(reduxLogger)
      : getDefaultMiddleware(),
  reducer: {
    basket: basketReducer,
    order: orderReducer,
    member: memberReducer,
  },
  preloadedState: loadState(),
});

// Har o'zgarishda saqlash / save on every change
store.subscribe(() => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store.getState()));
  } catch {
    /* joy tugasa e'tibor bermaymiz / ignore when storage is full */
  }
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;
