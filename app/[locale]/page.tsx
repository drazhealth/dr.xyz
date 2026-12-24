import Link from "next/link";
import { ArrowRight, BadgeCheck, Building2, CalendarCheck, CircleCheck, FileText, HeartHandshake, Languages, MapPin, MessageCircle, Phone, Plane, ShieldCheck, Users } from "lucide-react";
import { SpecIcon } from "@/components/Icon";
import { EnquiryBand, Faq, Pic } from "@/components/ui";
import { countries, doctors, faqs, journey, ops, portrait, portraitStyle, providers, specialties } from "@/lib/content";
import { isLocale, tr, uiOf, type Locale } from "@/lib/i18n";
import { site, wa } from "@/lib/site";

const PLACE: Record<string, string> = { TH: "/images/places/bangkok-city.webp", MY: "/images/places/kuala-lumpur.webp", DE: "/images/places/dusseldorf.webp" };
const FEATURED = ["heart", "cancer", "ortho", "bariatric", "ivf", "check", "neuro", "aesthetic"];
/** Zoom so every portrait shows head and shoulders at the same scale: [zoom, vertical focus]. */

/** Section heading used everywhere on the page: label, title, optional lead on the other side. */
function SectionHead({ eyebrow, title, lead, action }: { eyebrow: string; title: string; lead?: string; action?: React.ReactNode }) {
  return (
    <div className="shead reveal">
      <div className="shead__main">
        <p className="kicker">{eyebrow}</p>
        <h2 className="title">{title}</h2>
      </div>
      {(lead || action) && (
        <div className="shead__side">
          {lead && <p>{lead}</p>}
          {action}
        </div>
      )}
    </div>
  );
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "ar") as Locale;
  const t = uiOf(locale);
  const L = (p: string) => `/${locale}${p}`;
  const x = (ar: string, en: string) => (locale === "ar" ? ar : en);
  const hospitals = providers.filter((p) => p.kind === "hospital");
  const alt = { TH: t.altTH, MY: t.altMY, DE: t.altDE } as Record<string, string>;
  const featured = FEATURED.map((id) => specialties.find((s) => s.id === id)!).filter(Boolean);

  const services = [
    {
      img: "/images/care/atlas-5-2.webp",
      icon: <Building2 size={20} strokeWidth={1.75} />,
      title: x("العلاج التخصصي", "Specialist medical care"),
      text: x("المستشفيات والتخصصات الجراحية والطبية، مع مراجعة التقارير قبل السفر.", "Hospitals, surgery and medical specialties, with your reports reviewed before travel."),
      href: "/specialties",
      links: [["heart", "/specialties/heart"], ["cancer", "/specialties/cancer"], ["ortho", "/specialties/ortho"]],
    },
    {
      img: "/images/care/atlas-6-0.webp",
      icon: <HeartHandshake size={20} strokeWidth={1.75} />,
      title: x("التجميل الطبي والجراحة التجميلية", "Medical aesthetics & plastic surgery"),
      text: x("مراكز متخصصة للوجه والجسم والبشرة والأسنان، تبدأ باستشارة طبية.", "Specialty centres for face, body, skin and dentistry, starting with a medical consultation."),
      href: "/aesthetics",
      links: [["aesthetic", "/specialties/aesthetic"], ["derma", "/specialties/derma"], ["dental", "/specialties/dental"]],
    },
    {
      img: "/images/places/wellness-cinema.webp",
      icon: <ShieldCheck size={20} strokeWidth={1.75} />,
      title: x("الصحة والعافية وطول العمر الصحي", "Wellness & healthspan"),
      text: x("الفحوصات الشاملة والوقاية والصحة الأيضية وجودة الحياة.", "Health assessments, prevention, metabolic health and quality of life."),
      href: "/wellness",
      links: [["check", "/specialties/check"], ["wellness", "/specialties/wellness"], ["diabetes", "/specialties/diabetes"]],
    },
  ];
  const specName = (id: string) => tr(specialties.find((s) => s.id === id)!.title, locale);

  const why = [
    [<Languages key="a" size={22} strokeWidth={1.75} />, t.approach1, t.approach1Text],
    [<FileText key="b" size={22} strokeWidth={1.75} />, t.approach2, t.approach2Text],
    [<ShieldCheck key="c" size={22} strokeWidth={1.75} />, t.approach3, t.approach3Text],
  ] as const;
  const stepIcons = [MessageCircle, FileText, CalendarCheck, Plane];

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="xhero">
        <div className="xwrap xhero__grid">
          <div className="xhero__copy reveal">
            <p className="xhero__place">
              <MapPin size={16} strokeWidth={2} aria-hidden="true" />
              {t.heroEyebrow}
            </p>
            <h1 className="xhero__title">
              {t.heroTitle} <span>{t.heroAccent}</span>
            </h1>
            <p className="xhero__lead">{t.heroLead}</p>
            <div className="xactions">
              <Link className="xbtn" href={L("/enquiry")}>
                {t.heroCta1}
                <ArrowRight className="flip" size={18} strokeWidth={2} aria-hidden="true" />
              </Link>
              <Link className="xbtn xbtn--ghost" href={L("/hospitals")}>
                {t.heroCta2}
              </Link>
            </div>
            <ul className="xticks">
              {[t.heroCheck1, t.heroCheck2, t.heroCheck3].map((c) => (
                <li key={c}>
                  <CircleCheck size={18} strokeWidth={2} aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <figure className="xhero__media reveal-img">
            <Pic src="/images/places/thailand-cinema.webp" alt={t.heroAlt} eager sizes="(min-width: 980px) 50vw, 100vw" />
          </figure>
        </div>

        {/* quick enquiry bar */}
        <div className="xwrap">
          <form className="finder reveal" action={L("/enquiry")} method="get">
            <p className="finder__title">{x("ابدأ بخطوتين", "Start in two steps")}</p>
            <label className="finder__field">
              <span>{t.fSpec}</span>
              <select name="care" defaultValue="">
                <option value="">{t.select}</option>
                {specialties.map((s) => (
                  <option key={s.id} value={s.id}>
                    {tr(s.title, locale)}
                  </option>
                ))}
              </select>
            </label>
            <label className="finder__field">
              <span>{t.fDest}</span>
              <select name="dest" defaultValue="TH">
                {countries.map((c) => (
                  <option key={c.key} value={c.key}>
                    {tr(c.name, locale)}
                  </option>
                ))}
                <option value="advise">{t.fAdvise}</option>
              </select>
            </label>
            <button className="xbtn finder__go" type="submit">
              {t.startEnquiry}
              <ArrowRight className="flip" size={18} strokeWidth={2} aria-hidden="true" />
            </button>
          </form>
        </div>
      </section>

      {/* ---------- Proof ---------- */}
      <section className="proof" aria-label={t.statsAria}>
        <div className="xwrap">
          <dl className="proof__grid">
            {[
              ["15+", t.stat1],
              ["4", t.stat2],
              ["260+", t.stat3],
              ["≈10,000", t.stat4],
            ].map(([n, label]) => (
              <div key={label} className="proof__item reveal">
                <dt dir="ltr">{n}</dt>
                <dd>{label}</dd>
              </div>
            ))}
          </dl>
          <p className="proof__note">{t.statsNote}</p>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="xsec">
        <div className="xwrap">
          <SectionHead eyebrow={t.pathsEyebrow} title={t.pathsTitle} lead={t.pathsLead} />
          <div className="svc">
            {services.map((s, i) => (
              <article key={s.href} className="svc__card reveal" style={{ ["--d" as string]: i }}>
                <Link href={L(s.href)} className="svc__media" tabIndex={-1} aria-hidden="true">
                  <Pic src={s.img} alt="" sizes="(min-width: 980px) 400px, 100vw" />
                </Link>
                <div className="svc__body">
                  <span className="svc__icon">{s.icon}</span>
                  <h3>
                    <Link href={L(s.href)}>{s.title}</Link>
                  </h3>
                  <p>{s.text}</p>
                  <ul className="svc__links">
                    {s.links.map(([id, href]) => (
                      <li key={id}>
                        <Link href={L(href)}>
                          {specName(id)}
                          <ArrowRight className="flip" size={15} strokeWidth={2} aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Specialties ---------- */}
      <section className="xsec xsec--tint">
        <div className="xwrap">
          <SectionHead
            eyebrow={t.specEyebrow}
            title={t.specTitle}
            lead={t.specLead}
            action={
              <Link className="xlink" href={L("/specialties")}>
                {t.allSpecialties} · 16 <ArrowRight className="flip" size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
            }
          />
          <ul className="spec">
            {featured.map((s, i) => (
              <li key={s.id} className="reveal" style={{ ["--d" as string]: i % 4 }}>
                <Link href={L(`/specialties/${s.id}`)} className="spec__item">
                  <span className="spec__icon">
                    <SpecIcon id={s.id} />
                  </span>
                  <span className="spec__text">
                    <b>{tr(s.title, locale)}</b>
                    <small>{tr(s.short, locale)}</small>
                  </span>
                  <ArrowRight className="spec__arr flip" size={18} strokeWidth={2} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Hospitals ---------- */}
      <section className="xsec">
        <div className="xwrap">
          <SectionHead
            eyebrow={t.hospEyebrow}
            title={t.hospTitle}
            lead={t.hospLead}
            action={
              <Link className="xlink" href={L("/hospitals")}>
                {t.heroCta2} <ArrowRight className="flip" size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
            }
          />
          <div className="hosp">
            {hospitals
              .filter((h) => h.photo)
              .map((h, i) => (
                <Link key={h.id} href={L(`/hospitals#${h.id}`)} className="hosp__card reveal" style={{ ["--d" as string]: i }}>
                  <span className="hosp__media">
                    <Pic src={`/images/hospitals/${h.photo!.replace(/\.\w+$/, "")}.webp`} alt={tr(h.name, locale)} sizes="(min-width: 980px) 400px, 100vw" />
                  </span>
                  <span className="hosp__body">
                    <small>
                      <MapPin size={14} strokeWidth={2} aria-hidden="true" /> {tr(h.district, locale)}
                    </small>
                    <b>{tr(h.name, locale)}</b>
                    <span className="chips">
                      {h.tags[locale].slice(0, 3).map((g) => (
                        <i key={g}>{g}</i>
                      ))}
                    </span>
                  </span>
                </Link>
              ))}
            <div className="hosp__list reveal" style={{ ["--d" as string]: 2 }}>
              <p className="hosp__label">{x("مستشفيات أخرى في تايلند", "More hospitals in Thailand")}</p>
              <ul>
                {hospitals
                  .filter((h) => !h.photo)
                  .map((h) => (
                    <li key={h.id}>
                      <Link href={L(`/hospitals#${h.id}`)}>
                        <span>
                          <b>{tr(h.name, locale)}</b>
                          <small>
                            {tr(h.district, locale)} · {h.tags[locale][0]}
                          </small>
                        </span>
                        <ArrowRight className="flip" size={16} strokeWidth={2} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
              </ul>
              <Link className="xbtn xbtn--ghost xbtn--block" href={L("/plan")}>
                {t.helpChoose}
              </Link>
            </div>
          </div>
          <p className="fine">{t.disclaimer}</p>
        </div>
      </section>

      {/* ---------- Why Dr.xyz ---------- */}
      <section className="xsec xsec--tint">
        <div className="xwrap why">
          <figure className="why__media reveal-img">
            <Pic src="/images/story/team-history.webp" alt={t.approachImgAlt} sizes="(min-width: 980px) 560px, 100vw" />
            <figcaption>{t.approachCaption}</figcaption>
          </figure>
          <div className="why__copy">
            <p className="kicker reveal">{t.approachEyebrow}</p>
            <h2 className="title reveal">{t.approachTitle}</h2>
            <p className="why__lead reveal">{t.approachLead}</p>
            <ul className="why__list">
              {why.map(([icon, h, p], i) => (
                <li key={h} className="reveal" style={{ ["--d" as string]: i }}>
                  <span className="why__icon">{icon}</span>
                  <span>
                    <b>{h}</b>
                    <small>{p}</small>
                  </span>
                </li>
              ))}
            </ul>
            <Link className="xlink reveal" href={L("/team")}>
              {t.meetTeam} <ArrowRight className="flip" size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Process ---------- */}
      <section className="xsec">
        <div className="xwrap">
          <SectionHead eyebrow={t.journeyEyebrow} title={t.journeyTitle} lead={t.journeyLead} />
          <ol className="steps2">
            {journey.map(([h, p], i) => {
              const I = stepIcons[i] ?? CalendarCheck;
              return (
                <li key={i} className="reveal" style={{ ["--d" as string]: i }}>
                  <span className="steps2__top">
                    <span className="steps2__icon">
                      <I size={20} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="steps2__n">{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  <b>{tr(h, locale)}</b>
                  <p>{tr(p, locale)}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ---------- Team ---------- */}
      <section className="xsec xsec--tint">
        <div className="xwrap">
          <SectionHead
            eyebrow={t.teamEyebrow}
            title={x("أشخاص حقيقيون خلف كل رحلة علاجية.", "Real people behind every care journey.")}
            lead={t.teamLead}
            action={
              <Link className="xlink" href={L("/team")}>
                {t.meetTeam} <ArrowRight className="flip" size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
            }
          />
          <article className="leader leader--home reveal">
            <div className="leader__photo">
              <img src={portrait("portrait-don.jpg").src} width={portrait("portrait-don.jpg").width} height={portrait("portrait-don.jpg").height} alt="Don Adams" loading="lazy" />
            </div>
            <div className="leader__copy">
              <span className="loc">{t.donEyebrow}</span>
              <h3 className="leader__name">
                Don Adams {locale === "ar" && <small>دون آدامز</small>}
              </h3>
              <p className="leader__title">{t.donTitle}</p>
              <p>{t.donBio}</p>
              <div className="leader__facts">
                <div>
                  <b dir="ltr">15+</b>
                  <span>{t.donF1}</span>
                </div>
                <div>
                  <b>4</b>
                  <span>{t.donF2}</span>
                </div>
                <div>
                  <b>4</b>
                  <span>{t.donF3}</span>
                </div>
              </div>
            </div>
          </article>
          <ul className="crew2">
            {[...doctors.filter((d) => !d.photo.includes("azhar")), ...ops.slice(0, 2)].map((p, i) => {
              const ph = portrait(p.photo);
              return (
                <li key={p.photo} className="reveal" style={{ ["--d" as string]: i % 3 }}>
                  <span className="crew2__photo">
                    <img src={ph.src} width={ph.width} height={ph.height} alt="" loading="lazy" style={portraitStyle(p.photo)} />
                  </span>
                  <b>{tr(p.name, locale)}</b>
                  <small>{tr(p.title, locale)}</small>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ---------- Destinations ---------- */}
      <section className="xsec">
        <div className="xwrap">
          <SectionHead eyebrow={t.destEyebrow} title={t.destTitle} lead={t.destLead} />
          <div className="dest2">
            {countries.map((c, i) => (
              <Link key={c.key} href={L(`/destinations#${c.key.toLowerCase()}`)} className="dest2__card reveal" style={{ ["--d" as string]: i }}>
                <span className="dest2__media">
                  <Pic src={PLACE[c.key]} alt={alt[c.key]} sizes="(min-width: 980px) 400px, 100vw" />
                </span>
                <span className="dest2__body">
                  <small>{tr(c.tag, locale)}</small>
                  <b>{tr(c.name, locale)}</b>
                  <span>{tr(c.desc, locale)}</span>
                  <em>
                    {t.exploreCareIn} {tr(c.name, locale)} <ArrowRight className="flip" size={16} strokeWidth={2} aria-hidden="true" />
                  </em>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FAQ + contact ---------- */}
      <section className="xsec xsec--tint">
        <div className="xwrap faq2">
          <div className="faq2__side">
            <p className="kicker">{t.faqEyebrow}</p>
            <h2 className="title">{t.faqTitle}</h2>
            <div className="contact2 reveal">
              <p>
                <Users size={18} strokeWidth={1.75} aria-hidden="true" />
                {x("فريقنا في بانكوك يتحدث العربية", "Our Bangkok team speaks Arabic")}
              </p>
              <a href={site.phoneHref}>
                <Phone size={18} strokeWidth={1.75} aria-hidden="true" />
                <bdi dir="ltr">{site.phone}</bdi>
              </a>
              <a href={wa()} target="_blank" rel="noopener">
                <MessageCircle size={18} strokeWidth={1.75} aria-hidden="true" />
                WhatsApp
              </a>
              <Link className="xbtn xbtn--block" href={L("/enquiry")}>
                {t.startEnquiry}
              </Link>
            </div>
            <Link className="partner2 reveal" href={L("/partners")}>
              <BadgeCheck size={20} strokeWidth={1.75} aria-hidden="true" />
              <span>
                <b>{t.partnerTitle}</b>
                <small>{t.partnerCta}</small>
              </span>
            </Link>
          </div>
          <Faq items={faqs} locale={locale} />
        </div>
      </section>

      <EnquiryBand locale={locale} t={t} />
    </>
  );
}
