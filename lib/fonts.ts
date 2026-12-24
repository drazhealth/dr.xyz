import localFont from "next/font/local";

/*
 * Typography (both families are SIL Open Font License, so self-hosting on the web is allowed;
 * licence texts sit next to the files in app/fonts):
 *   - DM Sans               → Latin text and headings (named in the Dr.az brand book)
 *   - IBM Plex Sans Arabic  → Arabic text and headings
 */
export const dmSans = localFont({
  src: [
    { path: "../app/fonts/DMSans-latin.woff2", weight: "100 1000", style: "normal" },
  ],
  variable: "--font-en",
  display: "swap",
});

export const plexArabic = localFont({
  src: [
    { path: "../app/fonts/IBMPlexSansArabic-400.woff2", weight: "400", style: "normal" },
    { path: "../app/fonts/IBMPlexSansArabic-500.woff2", weight: "500", style: "normal" },
    { path: "../app/fonts/IBMPlexSansArabic-600.woff2", weight: "600", style: "normal" },
    { path: "../app/fonts/IBMPlexSansArabic-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-ar",
  display: "swap",
});
