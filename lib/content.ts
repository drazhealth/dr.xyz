import raw from "@/data/content.json";
import sizes from "@/data/image-sizes.json";
import type { Bi, Locale } from "./i18n";

type Item = { title: Bi; description: Bi };
export type Specialty = {
  id: string;
  group: "medical" | "family" | "wellbeing";
  image: string;
  title: Bi;
  short: Bi;
  intro: Bi;
  options: Item[];
  records: { en: string[]; ar: string[] };
  questions: { en: string[]; ar: string[] };
  faq: Item[];
  note: Bi;
  sources: [string, string][];
};
export type Provider = {
  id: string;
  kind: "hospital" | "aesthetic" | "wellness";
  city: string;
  district: Bi;
  name: Bi;
  en: string;
  summary: Bi;
  tags: { en: string[]; ar: string[] };
  source: string;
  photo?: string | null;
};
export type Person = { photo: string; name: Bi; title: Bi; location?: Bi; focus?: Bi; experience: Bi; role?: Bi };

const C = raw as unknown as {
  specialties: Record<string, Specialty>;
  THAI_PROVIDERS: Provider[];
  countryData: { key: string; flag: string; name: Bi; city: Bi; tag: Bi; desc: Bi; list: Bi[] }[];
  services: [string, string, Bi, Bi][];
  categories: [string, Bi][];
  purposeChoices: [string, Bi][];
  travelChoices: [string, Bi][];
  companionChoices: [string, Bi][];
  supportChoices: [string, Bi][];
  planStages: Bi[];
  doctors: Person[];
  ops: Person[];
  journey: [Bi, Bi][];
  faqs: [Bi, Bi][];
  careSteps: [Bi, Bi][];
  DRXYZ_WELLNESS_PILLARS: { image: string; title: Bi; description: Bi }[];
  aestheticPaths: { image: string; title: Bi; desc: Bi; id: string }[];
};

/** Order used across the site (the order of the original file). */
export const specialtyIds = C.services.map((s) => s[0]);
export const specialties = specialtyIds.map((id) => C.specialties[id]).filter(Boolean);
export const specialty = (id: string) => C.specialties[id];
export const categories = C.categories;
export const providers = C.THAI_PROVIDERS;
export const countries = C.countryData;
export const doctors = C.doctors;
export const ops = C.ops;
export const journey = C.journey;
export const faqs = C.faqs;
export const careSteps = C.careSteps;
export const pillars = C.DRXYZ_WELLNESS_PILLARS;
export const aestheticPaths = C.aestheticPaths;
export const choices = {
  purpose: C.purposeChoices,
  travel: C.travelChoices,
  companion: C.companionChoices,
  support: C.supportChoices,
  stages: C.planStages,
};

const SIZES = sizes as unknown as Record<string, [number, number]>;
export const img = (src: string) => {
  const [width, height] = SIZES[src] ?? [1200, 800];
  return { src, width, height };
};
export const portrait = (photo: string) => img(`/images/team/${photo.replace(/^portrait-/, "").replace(/\.\w+$/, "")}.webp`);
export const list = (v: { en: string[]; ar: string[] }, l: Locale) => v[l];

type Programme = { scope: Bi[]; prep: Bi };
export const programme = (id: string) => (raw as unknown as { programmeInfo: Record<string, Programme> }).programmeInfo[id];

/** Per-portrait zoom so every face sits at the same size in a 4:5 frame. [scale, transform-origin Y] */
const ZOOM: Record<string, [number, string]> = {
  don: [1.75, "16%"], mustafa: [2.3, "22%"], mohammed: [2.3, "17%"], issa: [1.25, "12%"],
  aya: [1.35, "14%"], azhar: [1.6, "18%"], khidr: [1.1, "10%"],
};
export const portraitStyle = (photo: string) => {
  const [s, y] = ZOOM[photo.replace(/^portrait-/, "").replace(/\.\w+$/, "")] ?? [1, "10%"];
  return { transform: `scale(${s})`, transformOrigin: `50% ${y}` };
};
