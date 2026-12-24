"use client";

import { useState } from "react";
import { SpecCard } from "./ui";
import type { Specialty } from "@/lib/content";
import { tr, type Bi, type Locale, type UI } from "@/lib/i18n";

export default function SpecialtyGrid({ items, cats, locale, t }: { items: Specialty[]; cats: [string, Bi][]; locale: Locale; t: UI }) {
  const [cat, setCat] = useState("all");
  const shown = items.filter((s) => cat === "all" || s.group === cat);
  return (
    <>
      <div className="filters">
        <div className="chips" role="group" aria-label={t.specFilter}>
          {cats.map(([v, label]) => (
            <button key={v} type="button" className="chip" aria-pressed={cat === v} onClick={() => setCat(v)}>
              {tr(label, locale)}
            </button>
          ))}
        </div>
      </div>
      <div className="sgrid">
        {shown.map((s, i) => (
          <SpecCard key={s.id} s={s} locale={locale} t={t} i={i} />
        ))}
      </div>
      <p className="note">{t.specImgNote}</p>
    </>
  );
}
