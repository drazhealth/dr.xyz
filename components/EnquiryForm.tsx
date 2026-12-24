"use client";

import { useEffect, useState } from "react";
import { tr, type Bi, type Locale, type UI } from "@/lib/i18n";

type Opt = [string, Bi];
type Data = { specs: Opt[]; providers: Opt[]; countries: { key: string; name: Bi }[]; travel: Opt[]; support: Opt[]; whatsapp: string };

const COUNTRIES = ["iraq", "saudi", "uae", "kuwait", "qatar", "bahrain", "oman", "jordan", "lebanon", "egypt", "other"] as const;

export default function EnquiryForm({ d, locale, t }: { d: Data; locale: Locale; t: UI }) {
  const T = (v: Bi) => tr(v, locale);
  const [step, setStep] = useState(0);
  const [bad, setBad] = useState<string[]>([]);
  const [sent, setSent] = useState(false);
  const [f, setF] = useState({ name: "", who: "", country: "", lang: locale === "ar" ? "arabic" : "english", time: "", dest: "TH", care: "", provider: "", purpose: "", travel: "unsure", comp: "", needs: [] as string[], agree: false });
  const set = (k: keyof typeof f, v: string | boolean | string[]) => setF((x) => ({ ...x, [k]: v }));

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const care = q.get("care");
    const provider = q.get("provider");
    const dest = q.get("dest");
    const purpose = q.get("purpose");
    setF((x) => ({
      ...x,
      care: care && d.specs.some((s) => s[0] === care) ? care : x.care,
      provider: provider && d.providers.some((p) => p[0] === provider) ? provider : x.provider,
      dest: dest && (dest === "advise" || d.countries.some((c) => c.key === dest)) ? dest : x.dest,
      purpose: purpose && ["first", "second", "estimate", "visit"].includes(purpose) ? purpose : x.purpose,
    }));
  }, [d]);

  const who: Opt[] = [["me", t.fMe], ["family", t.fFamily], ["clinician", t.fClin]];
  const country: Opt[] = COUNTRIES.map((k) => [k, t[k]]);
  const lang: Opt[] = [["arabic", t.arabic], ["english", t.english]];
  const time: Opt[] = [["any", t.anyTime], ["morning", t.morning], ["evening", t.evening]];
  const dests: Opt[] = [...d.countries.map((c) => [c.key, c.name] as Opt), ["advise", t.fAdvise]];
  const purposes: Opt[] = [["first", t.firstConsult], ["second", tr({ en: "Second opinion", ar: "رأي طبي ثانٍ" }, locale)], ["estimate", tr({ en: "Treatment cost estimate", ar: "تقدير تكلفة العلاج" }, locale)], ["visit", t.planVisit]];
  const comps: Opt[] = [["yes", t.yes], ["no", t.no], ["unsure", t.notSure]];
  const pick = (list: Opt[], v: string) => T(list.find((x) => x[0] === v)?.[1] ?? "");

  const required: Record<number, (keyof typeof f)[]> = { 0: ["name", "who", "country", "lang"], 1: ["care", "purpose"], 2: ["agree"] };
  const check = (s: number) => {
    const miss = required[s].filter((k) => !f[k] || (typeof f[k] === "string" && !(f[k] as string).trim()));
    setBad(miss as string[]);
    return miss.length === 0;
  };

  const rows: [string, string][] = [
    [t.lName, f.name.trim()],
    [t.lFor, pick(who, f.who)],
    [t.lResidence, pick(country, f.country)],
    [t.lLanguage, pick(lang, f.lang)],
    [t.lTime, pick(time, f.time)],
    [t.destination, pick(dests, f.dest)],
    [t.specialty, pick(d.specs, f.care)],
    [t.lProvider, f.dest === "TH" ? pick(d.providers, f.provider) : ""],
    [t.lPurpose, pick(purposes, f.purpose)],
    [t.lTravel, pick(d.travel, f.travel)],
    [t.lCompanion, pick(comps, f.comp)],
    [t.msgSupport, f.needs.map((k) => pick(d.support, k)).join(locale === "ar" ? "، " : ", ")],
  ].filter((r): r is [string, string] => Boolean(r[1]));

  const send = () => {
    if (!check(2)) return;
    const text = `${t.msgHello}\n\n${rows.map((r) => r.join(": ")).join("\n")}\n\n${t.msgEnd}`;
    setSent(true);
    window.location.assign(`https://wa.me/${d.whatsapp}?text=${encodeURIComponent(text)}`);
  };
  const go = (s: number) => {
    setStep(s);
    requestAnimationFrame(() => document.getElementById("enquiry-form")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const Select = ({ k, label, list, req, empty = true }: { k: keyof typeof f; label: string; list: Opt[]; req?: boolean; empty?: boolean }) => (
    <label className={`field${bad.includes(k) ? " is-bad" : ""}`}>
      <span>
        {label}
        {req && " *"}
      </span>
      <select value={f[k] as string} onChange={(e) => set(k, e.target.value)} required={req}>
        {empty && <option value="">{t.select}</option>}
        {list.map(([v, l]) => (
          <option key={v} value={v}>
            {T(l)}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <form id="enquiry-form" className="tool tool--form" onSubmit={(e) => e.preventDefault()} noValidate>
      <div className="tool__main">
        <ol className="stages">
          {[t.fContact, t.fDestTitle, t.fReviewTitle].map((s, i) => (
            <li key={i} className={i === step ? "is-on" : i < step ? "is-done" : ""}>
              <span>{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>

        {step === 0 && (
          <div>
            <h2>{t.fContact}</h2>
            <p className="tool__hint">{t.fStep1}</p>
            <div className="fields">
              <label className={`field field--full${bad.includes("name") ? " is-bad" : ""}`}>
                <span>{t.fName} *</span>
                <input type="text" value={f.name} placeholder={t.fNamePh} autoComplete="name" onChange={(e) => set("name", e.target.value)} required />
              </label>
              {Select({ k: "who", label: t.fFor, list: who, req: true })}
              {Select({ k: "country", label: t.fCountry, list: country, req: true })}
              {Select({ k: "lang", label: t.fLang, list: lang, req: true, empty: false })}
              {Select({ k: "time", label: t.fTime, list: time })}
            </div>
            <div className="tool__nav">
              <button type="button" className="btn" onClick={() => check(0) && go(1)}>
                {t.fNext1}
              </button>
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <h2>{t.fDestTitle}</h2>
            <p className="tool__hint">{t.fStep2}</p>
            <div className="fields">
              {Select({ k: "dest", label: t.fDest, list: dests, empty: false })}
              {Select({ k: "care", label: t.fSpec, list: d.specs, req: true })}
              {f.dest === "TH" && (
                <label className="field field--full">
                  <span>{t.fProvider}</span>
                  <select value={f.provider} onChange={(e) => set("provider", e.target.value)}>
                    <option value="">{t.fAdvise}</option>
                    {d.providers.map(([v, l]) => (
                      <option key={v} value={v}>
                        {T(l)}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <fieldset className={`field field--full${bad.includes("purpose") ? " is-bad" : ""}`}>
                <legend>{t.fNeed} *</legend>
                <div className="opts-row">
                  {purposes.map(([v, l]) => (
                    <label key={v} className="opt-pill">
                      <input type="radio" name="purpose" checked={f.purpose === v} onChange={() => set("purpose", v)} />
                      <span>{T(l)}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              {Select({ k: "travel", label: t.fTravel, list: d.travel, empty: false })}
              {Select({ k: "comp", label: t.fComp, list: comps })}
              <fieldset className="field field--full">
                <legend>{t.fSupport}</legend>
                <div className="opts-row">
                  {d.support.map(([v, l]) => (
                    <label key={v} className="opt-pill">
                      <input type="checkbox" checked={f.needs.includes(v)} onChange={(e) => set("needs", e.target.checked ? [...f.needs, v] : f.needs.filter((x) => x !== v))} />
                      <span>{T(l)}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
            <p className="small">{t.fPrivacy}</p>
            <div className="tool__nav">
              <button type="button" className="btn btn--ghost" onClick={() => go(0)}>
                {t.back}
              </button>
              <button type="button" className="btn" onClick={() => check(1) && go(2)}>
                {t.fReview}
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2>{t.fReviewTitle}</h2>
            <p className="tool__hint">{t.fStep3}</p>
            <dl className="review">
              {rows.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <label className={`consent${bad.includes("agree") ? " is-bad" : ""}`}>
              <input type="checkbox" checked={f.agree} onChange={(e) => set("agree", e.target.checked)} />
              <span>{t.fConsent} *</span>
            </label>
            <p className="small">{t.fNoStore}</p>
            <div className="tool__nav">
              <button type="button" className="btn btn--ghost" onClick={() => go(0)}>
                {t.fEdit}
              </button>
              <button type="button" className="btn" onClick={send}>
                {t.fSend}
              </button>
            </div>
            {sent && (
              <p className="small" role="status">
                {t.msgNote}
              </p>
            )}
          </div>
        )}
      </div>
    </form>
  );
}
