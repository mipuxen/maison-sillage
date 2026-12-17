// Tillar / languages
export type Lang = "en" | "uz" | "ko" | "ru";
export const LANGS: Lang[] = ["en", "uz", "ko", "ru"];
export const LANG_LABEL: Record<Lang, string> = { en: "EN", uz: "UZ", ko: "KO", ru: "RU" };
export const LANG_NAME: Record<Lang, string> = {
  en: "English",
  uz: "Oʻzbekcha",
  ko: "한국어",
  ru: "Русский",
};

// Bir matnning 4 tildagi ko'rinishi / one text in 4 languages
export type Loc<T> = Record<Lang, T>;
export const L = <T>(en: T, uz: T, ko: T, ru: T): Loc<T> => ({ en, uz, ko, ru });
