"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { tr, type Bi, type Locale, type UI } from "@/lib/i18n";

type Opt = [string, Bi];
type Prog = Record<string, { scope: Bi[]; prep: Bi }>;
type Data = { specs: Opt[]; prog: Prog; countries: { key: string; flag: string; name: Bi }[]; purpose: Opt[]; travel: Opt[]; companion: Opt[]; support: Opt[]; stages: Bi[] };

export default function Compass({ d, locale, t }: { d: Data; locale: Locale; t: UI }) {
  const T = (v: Bi) => tr(v, locale);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [care, setCare] = useState("");
  const [dest, setDest] = useState("TH");
  const [purpose, setPurpose] = useState("");
  const [travel, setTravel] = useState("unsure");
  const [comp, setComp] = useState("unsure");
  const [needs, setNeeds] = useState<string[]>([]);
  const [bad, setBad] = useState<string[]>([]);
  const [ticks, setTicks] = useState<number[]>([]);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const c = q.get("care");
    if (c && d.prog[c]) setCare(c);
  }, [d.prog]);

  const label = (list: Opt[], v: string) => T(list.find((x) => x[0] === v)?.[1] ?? "") || t.notSelected;
  const destName = dest === "advise" ? t.compare : T(d.countries.find((c) => c.key === dest)?.name ?? "");
  const next = () => {
    const miss = step === 0 ? (care ? [] : ["care"]) : step === 1 ? (purpose ? [] : ["purpose"]) : [];
    setBad(miss);
    if (miss.length) return;
    if (step < 2) setStep(step + 1);
    else {
      setDone(true);
      setTicks([]);
      requestAnimationFrame(() => document.getElementById("roadmap")?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  };

  const countryNote: Record<string, string> = { TH: t.noteTH, MY: t.noteMY, DE: t.noteDE, advise: t.noteCompare };
  const purposeNote: Record<string, string> = { first: t.noteFirst, second: t.noteSecond, estimate: t.noteEstimate, visit: t.noteVisit };
  const p = d.prog[care];
  const supportLabels = needs.map((k) => label(d.support, k));
  const timing = travel === "unsure" ? t.travelUnsure : `${t.travelWindow}${label(d.travel, travel)}${t.travelWindowEnd}`;
  const compText = comp === "yes" ? t.compYes : comp === "no" ? t.compNo : t.compUnsure;
  const blocks: [string, string[]][] = p
    ? [
        [t.stageBefore, [countryNote[dest], purposeNote[purpose], T(p.prep)].filter(Boolean)],
        [t.stageSpecialty, p.scope.map(T)],
        [t.stageFamily, [timing, compText, supportLabels.length ? t.supportSelected + supportLabels.join(" · ") : t.supportNone]],
        [t.careAfter, [t.after1, t.after2, t.after3]],
      ]
    : [];
  const checklist = [t.check1, t.check2, t.check3, t.check4, ...supportLabels.map((x) => t.check5 + x), t.check6];

  return (
    <>
      <div className="tool">
        <div className="tool__main">
          <ol className="stages" aria-label={t.planStages}>
            {d.stages.map((s, i) => (
              <li key={i} className={i === step ? "is-on" : i < step ? "is-done" : ""}>
                <span>{i + 1}</span>
                {T(s)}
              </li>
            ))}
          </ol>

          {step === 0 && (
            <div>
              <h2>{t.planQ1}</h2>
              <p className="tool__hint">{t.planQ1Note}</p>
              <div className="fields">
                <label className={`field${bad.includes("care") ? " is-bad" : ""}`}>
                  <span>{t.specialty} *</span>
                  <select value={care} onChange={(e) => setCare(e.target.value)}>
                    <option value="">{t.select}</option>
                    {d.specs.map(([v, l]) => (
                      <option key={v} value={v}>
                        {T(l)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>{t.destination} *</span>
                  <select value={dest} onChange={(e) => setDest(e.target.value)}>
                    {d.countries.map((c) => (
                      <option key={c.key} value={c.key}>
                        {T(c.name)}
                      </option>
                    ))}
                    <option value="advise">{t.compare}</option>
                  </select>
                </label>
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <h2>{t.planQ2}</h2>
              <p className="tool__hint">{t.planQ2Note}</p>
              <div className="fields">
                <fieldset className={`field field--full${bad.includes("purpose") ? " is-bad" : ""}`}>
                  <legend>{t.objective} *</legend>
                  <div className="opts-row">
                    {d.purpose.map(([v, l]) => (
                      <label key={v} className="opt-pill">
                        <input type="radio" name="purpose" value={v} checked={purpose === v} onChange={() => setPurpose(v)} />
                        <span>{T(l)}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <label className="field">
                  <span>{t.travelTimeQ}</span>
                  <select value={travel} onChange={(e) => setTravel(e.target.value)}>
                    {d.travel.map(([v, l]) => (
                      <option key={v} value={v}>
                        {T(l)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>{t.companionQ}</span>
                  <select value={comp} onChange={(e) => setComp(e.target.value)}>
                    {d.companion.map(([v, l]) => (
                      <option key={v} value={v}>
                        {T(l)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2>{t.planQ3}</h2>
              <p className="tool__hint">{t.planQ3Note}</p>
              <div className="fields">
                <div className="field field--full">
                  <div className="opts-row">
                    {d.support.map(([v, l]) => (
                      <label key={v} className="opt-pill">
                        <input type="checkbox" checked={needs.includes(v)} onChange={(e) => setNeeds(e.target.checked ? [...needs, v] : needs.filter((x) => x !== v))} />
                        <span>{T(l)}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="tool__nav">
            {step > 0 && (
              <button type="button" className="btn btn--ghost" onClick={() => setStep(step - 1)}>
                {t.back}
              </button>
            )}
            <button type="button" className="btn" onClick={next}>
              {step === 0 ? t.continue1 : step === 1 ? t.continue2 : t.createRoadmap}
            </button>
          </div>
        </div>
        <aside className="tool__aside">
          <img src="/images/places/bangkok-skyline.webp" alt={t.skylineAlt} width={1280} height={554} />
          <div className="tool__aside-body">
            <h3>{t.journeyStarts}</h3>
            <dl className="sumlist">
              <div>
                <dt>{t.specialty}</dt>
                <dd>{label(d.specs, care)}</dd>
              </div>
              <div>
                <dt>{t.destination}</dt>
                <dd>{destName}</dd>
              </div>
              <div>
                <dt>{t.objective}</dt>
                <dd>{label(d.purpose, purpose)}</dd>
              </div>
            </dl>
            <small>{t.summaryNote}</small>
          </div>
        </aside>
      </div>

      {done && p && (
        <section id="roadmap" className="roadmap">
          <h2>{t.roadmapTitle}</h2>
          <p className="tool__hint">{t.roadmapLead}</p>
          <dl className="review">
            {[
              [t.specialty, label(d.specs, care)],
              [t.destination, destName],
              [t.objective, label(d.purpose, purpose)],
              [t.travelTime, label(d.travel, travel)],
              [t.companions, label(d.companion, comp)],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          {dest === "advise" && (
            <div className="checklist">
              <h3>{t.compareTitle}</h3>
              <ul>
                {d.countries.map((c) => (
                  <li key={c.key}>
                    <b>
                      {c.flag} {T(c.name)}
                    </b>{" "}
                    — {countryNote[c.key]}
                  </li>
                ))}
              </ul>
              <p className="small">{t.compareNote}</p>
            </div>
          )}
          <div className="roadmap__stages" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))" }}>
            {blocks.map(([h, items]) => (
              <div key={h}>
                <h3>{h}</h3>
                <ul>
                  {items.map((x, i) => (
                    <li key={i}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="checklist">
            <h3>{t.checklistTitle}</h3>
            <p className="small">{t.checklistNote}</p>
            <ul>
              {checklist.map((x, i) => (
                <li key={i}>
                  <label>
                    <input type="checkbox" checked={ticks.includes(i)} onChange={(e) => setTicks(e.target.checked ? [...ticks, i] : ticks.filter((k) => k !== i))} />
                    <span>{x}</span>
                  </label>
                </li>
              ))}
            </ul>
            <div className="progress" aria-hidden="true">
              <i style={{ width: `${(ticks.length / checklist.length) * 100}%` }} />
            </div>
            <p className="small" aria-live="polite">
              {t.confirmed}
              {ticks.length}
              {t.of}
              {checklist.length}
              {t.items}
            </p>
          </div>
          <p className="small">{t.roadmapNote}</p>
          <div className="actions">
            <Link className="btn" href={`/${locale}/enquiry?care=${care}&dest=${dest}&purpose=${purpose}`}>
              {t.roadmapEnquiry}
            </Link>
            <button type="button" className="btn btn--ghost" onClick={() => window.print()}>
              {t.print}
            </button>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => {
                setDone(false);
                setStep(0);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              {t.edit}
            </button>
          </div>
        </section>
      )}
    </>
  );
}
