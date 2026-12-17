// i18n: til lug'atlari va useI18n hook / dictionaries and the useI18n hook
import { ReactNode, Fragment, createElement } from "react";
import en, { DictKey } from "./en";
import uz from "./uz";
import ko from "./ko";
import ru from "./ru";
import { Lang, Loc } from "./loc";
import { useAppSelector } from "../../app/hooks";

export * from "./loc";

const dicts = { en, uz, ko, ru };

// "{n}" kabi joylarni qiymat bilan almashtirish / fill "{n}"-style placeholders
export function translate(lang: Lang, key: DictKey, vars?: Record<string, string | number>) {
  let text = dicts[lang][key] ?? en[key];
  if (vars) for (const [k, v] of Object.entries(vars)) text = text.split(`{${k}}`).join(String(v));
  return text;
}

export function useI18n() {
  const lang = useAppSelector((s) => s.ui.lang);
  const t = (key: DictKey, vars?: Record<string, string | number>) => translate(lang, key, vars);
  // Matn ichiga komponent qo'yish: "leaves a {em}" -> [..., <em/>] / put a node inside a text
  const rich = (key: DictKey, name: string, node: ReactNode) => {
    const [before, after] = translate(lang, key).split(`{${name}}`);
    return createElement(Fragment, null, before, node, after ?? "");
  };
  // 4 tildagi qiymatdan joriysini olish / pick the current language from a Loc value
  const loc = <T,>(value: Loc<T>) => value[lang] ?? value.en;
  return { lang, t, rich, loc };
}
