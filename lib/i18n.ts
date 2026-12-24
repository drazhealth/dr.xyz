import ui from "@/data/ui.json";

export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ar";

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);
export const dirOf = (l: Locale) => (l === "ar" ? "rtl" : "ltr");
export const otherLocale = (l: Locale): Locale => (l === "ar" ? "en" : "ar");

/** A text that is the same in both languages, or one per language. */
export type Bi = string | { en: string; ar: string };
export const tr = (v: Bi | undefined, l: Locale): string => (v == null ? "" : typeof v === "string" ? v : v[l]);

export type UIKey = keyof typeof ui;
/** All interface and page sentences, word for word from the Dr.xyz patient website file. */
export const uiOf = (l: Locale) => {
  const out = {} as Record<UIKey, string>;
  for (const k of Object.keys(ui) as UIKey[]) out[k] = ui[k][l];
  return out;
};
export type UI = ReturnType<typeof uiOf>;

export const href = (l: Locale, path = "") => `/${l}${path}`;
