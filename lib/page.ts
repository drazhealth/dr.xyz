import { isLocale, uiOf, type Locale } from "./i18n";

/** Shared start of every page: the locale, its sentences and a path helper. */
export async function pageOf(params: Promise<{ locale: string }>) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "ar") as Locale;
  return { locale, t: uiOf(locale), L: (p: string) => `/${locale}${p}` };
}
export const titleOf = async (params: Promise<{ locale: string }>, key: (t: ReturnType<typeof uiOf>) => string) => {
  const { t } = await pageOf(params);
  return { title: key(t) };
};
