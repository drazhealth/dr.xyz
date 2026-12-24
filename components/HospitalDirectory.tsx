"use client";

import { useState } from "react";
import { ProviderCard } from "./ui";
import type { Provider } from "@/lib/content";
import { tr, type Locale, type UI } from "@/lib/i18n";

export default function HospitalDirectory({ items, locale, t }: { items: Provider[]; locale: Locale; t: UI }) {
  const [city, setCity] = useState("all");
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const shown = items.filter(
    (p) =>
      (city === "all" || p.city === city) &&
      (!needle || [tr(p.name, "en"), tr(p.name, "ar"), tr(p.summary, locale), ...p.tags.en, ...p.tags.ar].join(" ").toLowerCase().includes(needle))
  );
  return (
    <>
      <div className="filters">
        <div className="chips" role="group" aria-label={t.filterCity}>
          {[
            ["all", t.allHospitals],
            ["Bangkok", t.bangkok],
            ["Phuket", t.phuket],
          ].map(([v, label]) => (
            <button key={v} type="button" className="chip" aria-pressed={city === v} onClick={() => setCity(v)}>
              {label}
            </button>
          ))}
        </div>
        <label className="search">
          {t.searchLabel}
          <input type="search" value={q} placeholder={t.searchPh} onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>
      {shown.length ? (
        <div className="pgrid">
          {shown.map((p, i) => (
            <div key={p.id} id={p.id} className="pslot" style={{ gridColumn: p.photo && shown.length > 2 ? "span 1" : undefined }}>
              <ProviderCard p={p} locale={locale} t={t} i={i} />
            </div>
          ))}
        </div>
      ) : (
        <p className="empty">{t.noMatch}</p>
      )}
    </>
  );
}
