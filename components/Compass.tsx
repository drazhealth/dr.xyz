"use client";

import Link from "next/link";
import { Flag, isFlag } from "@/components/Flag";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  Calculator,
  Car,
  Check,
  ClipboardList,
  FileSearch,
  Globe2,
  HeartHandshake,
  Hotel,
  Languages,
  MapPin,
  Plane,
  Printer,
  RefreshCw,
  RotateCcw,
  Stethoscope,
  Users,
} from "lucide-react";
import { SpecIcon } from "@/components/Icon";
import { tr, type Bi, type Locale, type UI } from "@/lib/i18n";

type Opt = [string, Bi];
type Prog = Record<string, { scope: Bi[]; prep: Bi }>;
type Data = { specs: Opt[]; prog: Prog; countries: { key: string; flag: string; name: Bi }[]; purpose: Opt[]; travel: Opt[]; companion: Opt[]; support: Opt[]; stages: Bi[] };

const PURPOSE_ICON: Record<string, typeof Stethoscope> = { first: Stethoscope, second: FileSearch, estimate: Calculator, visit: CalendarCheck };
const SUPPORT_ICON: Record<string, typeof Stethoscope> = { translation: Languages, hotel: Hotel, transport: Car, accompany: Users, followup: RefreshCw };
const STAGE_ICON = [ClipboardList, Stethoscope, HeartHandshake, RefreshCw];

/** Care planner: three short steps, a live summary, then a printable roadmap. */
export default function Compass({ d, locale, t }: { d: Data; locale: Locale; t: UI }) {
  const T = (v: Bi) => tr(v, locale);
  const ar = locale === "ar";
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
  const top = () => requestAnimationFrame(() => document.getElementById("planner")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  const goto = (s: number) => {
    setStep(s);
    setBad([]);
    top();
  };
  const next = () => {
    const miss = step === 0 ? (care ? [] : ["care"]) : step === 1 ? (purpose ? [] : ["purpose"]) : [];
    setBad(miss);
    if (miss.length) return;
    if (step < 2) goto(step + 1);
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
  const dests: { key: string; name: string; Icon: typeof MapPin }[] = [
    ...d.countries.map((c) => ({ key: c.key, name: T(c.name), Icon: MapPin })),
    { key: "advise", name: ar ? "ساعدني في الاختيار" : "Help me choose", Icon: Globe2 },
  ];
  const Next = ar ? ArrowLeft : ArrowRight;
  const Prev = ar ? ArrowRight : ArrowLeft;

  const summary: [string, string, boolean][] = [
    [t.specialty, label(d.specs, care), Boolean(care)],
    [t.destination, destName, true],
    [t.objective, label(d.purpose, purpose), Boolean(purpose)],
  ];

  return (
    <>
      <div id="planner" className="pl">
        <div className="pl__card">
          <ol className="pl__steps" aria-label={t.planStages}>
            {d.stages.map((s, i) => (
              <li key={i} className={i === step ? "is-on" : i < step ? "is-done" : ""}>
                <button type="button" onClick={() => i < step && goto(i)} disabled={i > step} aria-current={i === step ? "step" : undefined}>
                  <span className="pl__num">{i < step ? <Check size={15} strokeWidth={2.5} aria-hidden="true" /> : i + 1}</span>
                  <span className="pl__stepname">{T(s)}</span>
                </button>
              </li>
            ))}
          </ol>

          {step === 0 && (
            <div className="pl__body">
              <h2 className="pl__q">{t.planQ1}</h2>
              <p className="pl__hint">{ar ? "اختر الاختصاص ثم الوجهة." : "Pick a specialty, then a destination."}</p>

              <p className={`pl__label${bad.includes("care") ? " is-bad" : ""}`}>
                {t.specialty} <em>*</em>
              </p>
              <div className="pl__tiles" role="radiogroup" aria-label={t.specialty}>
                {d.specs.map(([v, l]) => (
                  <button key={v} type="button" role="radio" aria-checked={care === v} className={`pl__tile${care === v ? " is-on" : ""}`} onClick={() => (setCare(v), setBad([]))}>
                    <span className="pl__tileicon">
                      <SpecIcon id={v} size={20} />
                    </span>
                    <span>{T(l)}</span>
                  </button>
                ))}
              </div>
              {bad.includes("care") && <p className="pl__err">{ar ? "اختر اختصاصاً للمتابعة." : "Choose a specialty to continue."}</p>}

              <p className="pl__label">{t.destination}</p>
              <div className="pl__dests" role="radiogroup" aria-label={t.destination}>
                {dests.map(({ key, name, Icon }) => (
                  <button key={key} type="button" role="radio" aria-checked={dest === key} className={`pl__dest${dest === key ? " is-on" : ""}`} onClick={() => setDest(key)}>
                    {isFlag(key) ? <Flag code={key} /> : <Icon size={18} strokeWidth={1.75} aria-hidden="true" />}
                    {name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="pl__body">
              <h2 className="pl__q">{t.planQ2}</h2>
              <p className="pl__hint">{t.planQ2Note}</p>

              <p className={`pl__label${bad.includes("purpose") ? " is-bad" : ""}`}>
                {t.objective} <em>*</em>
              </p>
              <div className="pl__options" role="radiogroup" aria-label={t.objective}>
                {d.purpose.map(([v, l]) => {
                  const I = PURPOSE_ICON[v] ?? Stethoscope;
                  return (
                    <button key={v} type="button" role="radio" aria-checked={purpose === v} className={`pl__option${purpose === v ? " is-on" : ""}`} onClick={() => (setPurpose(v), setBad([]))}>
                      <span className="pl__tileicon">
                        <I size={20} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      {T(l)}
                    </button>
                  );
                })}
              </div>
              {bad.includes("purpose") && <p className="pl__err">{ar ? "اختر هدف الزيارة للمتابعة." : "Choose an objective to continue."}</p>}

              <div className="pl__two">
                <div>
                  <p className="pl__label">{t.travelTimeQ}</p>
                  <div className="pl__pills">
                    {d.travel.map(([v, l]) => (
                      <button key={v} type="button" aria-pressed={travel === v} className={`pl__pill${travel === v ? " is-on" : ""}`} onClick={() => setTravel(v)}>
                        {T(l)}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="pl__label">{t.companionQ}</p>
                  <div className="pl__pills">
                    {d.companion.map(([v, l]) => (
                      <button key={v} type="button" aria-pressed={comp === v} className={`pl__pill${comp === v ? " is-on" : ""}`} onClick={() => setComp(v)}>
                        {T(l)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="pl__body">
              <h2 className="pl__q">{t.planQ3}</h2>
              <p className="pl__hint">{t.planQ3Note}</p>
              <div className="pl__options">
                {d.support.map(([v, l]) => {
                  const I = SUPPORT_ICON[v] ?? HeartHandshake;
                  const on = needs.includes(v);
                  return (
                    <button key={v} type="button" aria-pressed={on} className={`pl__option${on ? " is-on" : ""}`} onClick={() => setNeeds(on ? needs.filter((x) => x !== v) : [...needs, v])}>
                      <span className="pl__tileicon">
                        <I size={20} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      {T(l)}
                      <span className="pl__check" aria-hidden="true">
                        <Check size={14} strokeWidth={3} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="pl__nav">
            {step > 0 ? (
              <button type="button" className="pl__back" onClick={() => goto(step - 1)}>
                <Prev size={18} strokeWidth={2} aria-hidden="true" />
                {t.back}
              </button>
            ) : (
              <span />
            )}
            <button type="button" className="pl__next" onClick={next}>
              {step === 0 ? t.continue1 : step === 1 ? t.continue2 : t.createRoadmap}
              <Next size={18} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>

        <aside className="pl__side">
          <div className="pl__sum">
            <p className="pl__sumtitle">
              <Plane size={18} strokeWidth={1.75} aria-hidden="true" />
              {t.journeyStarts}
            </p>
            <dl>
              {summary.map(([k, v, ok]) => (
                <div key={k} className={ok ? "is-ok" : ""}>
                  <span className="pl__dot" aria-hidden="true">
                    {ok && <Check size={13} strokeWidth={3} />}
                  </span>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="pl__bar" aria-hidden="true">
              <i style={{ width: `${((step + (done ? 1 : 0)) / 3) * 100}%` }} />
            </div>
            <small>{t.summaryNote}</small>
          </div>
        </aside>
      </div>

      {done && p && (
        <section id="roadmap" className="rm">
          <div className="rm__head">
            <div>
              <p className="kicker">{ar ? "خريطتك جاهزة" : "Your roadmap is ready"}</p>
              <h2 className="title">{t.roadmapTitle}</h2>
              <p className="rm__lead">{t.roadmapLead}</p>
            </div>
            <ul className="rm__chips">
              {[
                [t.specialty, label(d.specs, care)],
                [t.destination, destName],
                [t.objective, label(d.purpose, purpose)],
                [t.travelTime, label(d.travel, travel)],
                [t.companions, label(d.companion, comp)],
              ].map(([k, v]) => (
                <li key={k}>
                  <small>{k}</small>
                  <b>{v}</b>
                </li>
              ))}
            </ul>
          </div>

          {dest === "advise" && (
            <div className="rm__compare">
              <h3>{t.compareTitle}</h3>
              <ul>
                {d.countries.map((c) => (
                  <li key={c.key}>
                    <b>{isFlag(c.key) && <Flag code={c.key} />}{T(c.name)}</b>
                    <span>{countryNote[c.key]}</span>
                  </li>
                ))}
              </ul>
              <p className="rm__fine">{t.compareNote}</p>
            </div>
          )}

          <ol className="rm__stages">
            {blocks.map(([h, items], i) => {
              const I = STAGE_ICON[i] ?? ClipboardList;
              return (
                <li key={h}>
                  <span className="rm__top">
                    <span className="rm__icon">
                      <I size={20} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="rm__n">{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  <h3>{h}</h3>
                  <ul>
                    {items.map((x, k) => (
                      <li key={k}>{x}</li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>

          <div className="rm__check">
            <div className="rm__checkhead">
              <div>
                <h3>{t.checklistTitle}</h3>
                <p>{t.checklistNote}</p>
              </div>
              <b aria-live="polite">
                {ticks.length}/{checklist.length}
              </b>
            </div>
            <div className="pl__bar" aria-hidden="true">
              <i style={{ width: `${(ticks.length / checklist.length) * 100}%` }} />
            </div>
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
          </div>

          <p className="rm__fine">{t.roadmapNote}</p>
          <div className="rm__actions">
            <Link className="pl__next" href={`/${locale}/enquiry?care=${care}&dest=${dest}&purpose=${purpose}`}>
              {t.roadmapEnquiry}
              <Next size={18} strokeWidth={2} aria-hidden="true" />
            </Link>
            <button type="button" className="pl__back" onClick={() => window.print()}>
              <Printer size={18} strokeWidth={1.75} aria-hidden="true" />
              {t.print}
            </button>
            <button
              type="button"
              className="pl__back"
              onClick={() => {
                setDone(false);
                goto(0);
              }}
            >
              <RotateCcw size={18} strokeWidth={1.75} aria-hidden="true" />
              {t.edit}
            </button>
          </div>
        </section>
      )}
    </>
  );
}
