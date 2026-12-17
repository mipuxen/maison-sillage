import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Lang } from "../../lib/i18n/loc";

// Til va rejim (kunduzgi/tungi) / language and theme (light/dark)
export type Theme = "light" | "dark";

interface UiState {
  lang: Lang;
  theme: Theme;
}

// Birinchi kirishda tizim sozlamasiga qaraymiz / on first visit follow the system setting
const prefersDark =
  typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches;

const initialState: UiState = { lang: "en", theme: prefersDark ? "dark" : "light" };

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setLang(state, action: PayloadAction<Lang>) {
      state.lang = action.payload;
    },
    toggleTheme(state) {
      state.theme = state.theme === "dark" ? "light" : "dark";
    },
  },
});

export const { setLang, toggleTheme } = uiSlice.actions;
export default uiSlice.reducer;
