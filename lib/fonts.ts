import localFont from "next/font/local";

/*
 * Typography (both families are SIL Open Font License, so self-hosting on the web is allowed;
 * licence texts sit next to the files in app/fonts):
 *   - DM Sans               → Latin text and headings (named in the Dr.az brand book)
 *   - Noto Sans Arabic      → Arabic text and headings (the font of the original Dr.xyz site)
 */
export const dmSans = localFont({
  src: [
    { path: "../app/fonts/DMSans-latin.woff2", weight: "100 1000", style: "normal" },
  ],
  variable: "--font-en",
  display: "swap",
});

export const plexArabic = localFont({
  src: [{ path: "../app/fonts/NotoSansArabic-var.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-ar",
  display: "swap",
});
