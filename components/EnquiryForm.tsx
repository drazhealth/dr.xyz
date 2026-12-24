"use client";

import { useEffect, useState } from "react";
import { WaIcon } from "@/components/Icon";
import { tr, type Bi, type Locale, type UI } from "@/lib/i18n";

type Opt = [string, Bi];
type Data = { specs: Opt[]; providers: Opt[]; countries: { key: string; name: Bi }[]; travel: Opt[]; support: Opt[]; whatsapp: string };

const COUNTRIES = ["iraq", "saudi", "uae", "kuwait", "qatar", "bahrain", "oman", "jordan", "lebanon", "egypt", "other"] as const;

/** One-screen enquiry: a few essentials, then the summary opens in WhatsApp. */
export default function EnquiryForm({ d, locale, t }: { d: Data; locale: Locale; t: UI }) {
  const T = (v: Bi) => tr(v, locale);
  const ar = locale === "ar";
  const [bad, setBad] = useState<string[]>([]);
  const [sent, setSent] = useState(false);
  const [f, setF] = useState({ name: "", country: "", dest: "TH", care: "", provider: "", purpose: "", note: "", agree: false });
  const set = (k: keyof typeof f, v: string | boolean) => {
    setF((x) => ({ ...x, [k]: v }));
    setBad((b) => b.filter((x) => x !== k));
  };

  // Prefill from links such as /enquiry?care=heart&dest=MY&provider=bumrungrad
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

  const country: Opt[] = COUNTRIES.map((k) => [k, t[k]]);
  const dests: Opt[] = [...d.countries.map((c) => [c.key, c.name] as Opt), ["advise", t.fAdvise]];
  const purposes: Opt[] = [
    ["first", t.firstConsult],
    ["second", { en: "Second opinion", ar: "رأي طبي ثانٍ" }],
    ["estimate", { en: "Cost estimate", ar: "تقدير التكلفة" }],
    ["visit", t.planVisit],
  ];
  const pick = (list: Opt[], v: string) => T(list.find((x) => x[0] === v)?.[1] ?? "");

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const miss = (["name", "country", "care", "agree"] as const).filter((k) => (typeof f[k] === "string" ? !(f[k] as string).trim() : !f[k]));
    setBad(miss as unknown as string[]);
    if (miss.length) {
      document.querySelector<HTMLElement>(`[data-k="${miss[0]}"]`)?.focus();
      return;
    }
    const rows: [string, string][] = [
      [t.lName, f.name.trim()],
      [t.lResidence, pick(country, f.country)],
      [t.specialty, pick(d.specs, f.care)],
      [t.destination, pick(dests, f.dest)],
      [t.lProvider, f.provider ? pick(d.providers, f.provider) : ""],
      [t.lPurpose, pick(purposes, f.purpose)],
      [ar ? "ملاحظة" : "Note", f.note.trim()],
    ].filter((r): r is [string, string] => Boolean(r[1]));
    const text = `${t.msgHello}\n\n${rows.map((r) => r.join(": ")).join("\n")}\n\n${t.msgEnd}`;
    setSent(true);
    window.location.assign(`https://wa.me/${d.whatsapp}?text=${encodeURIComponent(text)}`);
  };

  const cls = (k: string, extra = "") => `ef__field${extra}${bad.includes(k) ? " is-bad" : ""}`;
  const req = <em aria-hidden="true">*</em>;

  return (
    <form id="enquiry-form" className="ef" onSubmit={send} noValidate>
      <div className="ef__head">
        <h2>{ar ? "أرسل طلبك" : "Send your enquiry"}</h2>
        <p>{ar ? "دقيقة واحدة. نرد عليك عبر واتساب." : "Takes a minute. We reply on WhatsApp."}</p>
      </div>

      <div className="ef__grid">
        <label className={cls("name", " ef__field--full")}>
          <span>
            {t.fName} {req}
          </span>
          <input data-k="name" type="text" value={f.name} placeholder={t.fNamePh} autoComplete="name" onChange={(e) => set("name", e.target.value)} />
        </label>

        <label className={cls("country")}>
          <span>
            {t.fCountry} {req}
          </span>
          <select data-k="country" value={f.country} onChange={(e) => set("country", e.target.value)}>
            <option value="">{t.select}</option>
            {country.map(([v, l]) => (
              <option key={v} value={v}>
                {T(l)}
              </option>
            ))}
          </select>
        </label>

        <label className={cls("care")}>
          <span>
            {t.fSpec} {req}
          </span>
          <select data-k="care" value={f.care} onChange={(e) => set("care", e.target.value)}>
            <option value="">{t.select}</option>
            {d.specs.map(([v, l]) => (
              <option key={v} value={v}>
                {T(l)}
              </option>
            ))}
          </select>
        </label>

        <label className={cls("dest", f.dest === "TH" ? "" : " ef__field--full")}>
          <span>{t.fDest}</span>
          <select value={f.dest} onChange={(e) => set("dest", e.target.value)}>
            {dests.map(([v, l]) => (
              <option key={v} value={v}>
                {T(l)}
              </option>
            ))}
          </select>
        </label>

        {f.dest === "TH" && (
          <label className={cls("provider")}>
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

        <fieldset className="ef__field ef__field--full">
          <legend>{t.fNeed}</legend>
          <div className="ef__pills">
            {purposes.map(([v, l]) => (
              <label key={v} className="ef__pill">
                <input type="radio" name="purpose" checked={f.purpose === v} onChange={() => set("purpose", v)} />
                <span>{T(l)}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className="ef__field ef__field--full">
          <span>
            {ar ? "ملاحظة قصيرة" : "Short note"} <small>{ar ? "(اختياري)" : "(optional)"}</small>
          </span>
          <textarea rows={3} value={f.note} maxLength={400} placeholder={ar ? "مثلاً: موعد السفر المتوقع أو سؤالك الأهم. لا تكتب تفاصيل طبية." : "e.g. expected travel date or your main question. No medical details."} onChange={(e) => set("note", e.target.value)} />
        </label>
      </div>

      <label className={`ef__consent${bad.includes("agree") ? " is-bad" : ""}`}>
        <input data-k="agree" type="checkbox" checked={f.agree} onChange={(e) => set("agree", e.target.checked)} />
        <span>{t.fConsent}</span>
      </label>

      {bad.length > 0 && (
        <p className="ef__err" role="alert">
          {ar ? "يرجى إكمال الحقول المطلوبة." : "Please complete the required fields."}
        </p>
      )}

      <button type="submit" className="ef__send">
        <WaIcon size={22} />
        {ar ? "إرسال الطلب عبر واتساب" : "Send via WhatsApp"}
      </button>

      <p className="ef__fine">{sent ? t.msgNote : t.fPrivacy}</p>
    </form>
  );
}
