import Link from "next/link";
import { Arrow, EnquiryBand, Faq, Head, Pic, SpecCard } from "@/components/ui";
import { countries, faqs, journey, providers, specialty } from "@/lib/content";
import { isLocale, tr, uiOf, type Locale } from "@/lib/i18n";

const FEATURED = ["bariatric", "heart", "ortho", "ivf", "check", "cancer"];
const PLACE: Record<string, string> = { TH: "/images/places/bangkok-city.webp", MY: "/images/places/kuala-lumpur.webp", DE: "/images/places/dusseldorf.webp" };

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "ar") as Locale;
  const t = uiOf(locale);
  const L = (p: string) => `/${locale}${p}`;
  const hospitals = providers.filter((p) => p.kind === "hospital");
  const alt = { TH: t.altTH, MY: t.altMY, DE: t.altDE } as Record<string, string>;

  return (
    <>
      <section className="hero">
        <div className="hero__in">
          <div className="hero__copy reveal">
            <p className="eyebrow">{t.heroEyebrow}</p>
            <h1 className="hero__title">
              {t.heroTitle} <span>{t.heroAccent}</span>
            </h1>
            <p className="lead">{t.heroLead}</p>
            <div className="actions">
              <Link className="btn" href={L("/enquiry")}>
                {t.heroCta1} <Arrow />
              </Link>
              <Link className="btn btn--ghost" href={L("/hospitals")}>
                {t.heroCta2}
              </Link>
            </div>
            <ul className="checks">
              <li>{t.heroCheck1}</li>
              <li>{t.heroCheck2}</li>
              <li>{t.heroCheck3}</li>
            </ul>
          </div>
          <div className="hero__art">
            <span className="hero__glow" aria-hidden="true" />
            <span className="hero__frame" aria-hidden="true" />
            <figure className="hero__main reveal-img">
              <Pic src="/images/places/thailand-cinema.webp" alt={t.heroAlt} eager sizes="(min-width: 980px) 58vw, 100vw" />
            </figure>
          </div>
        </div>
      </section>

      <section className="stats" aria-label={t.statsAria}>
        <div className="stats__in">
          {[
            ["15+", t.stat1],
            ["4", t.stat2],
            ["260+", t.stat3],
            ["≈10,000", t.stat4],
          ].map(([n, label], i) => (
            <div key={label} className="stat reveal" style={{ ["--d" as string]: i }}>
              <b dir="ltr">{n}</b>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <p className="stats__note">{t.statsNote}</p>
      </section>

      <section className="section wrap">
        <Head eyebrow={t.pathsEyebrow} title={t.pathsTitle} lead={t.pathsLead} />
        <div className="paths">
          {[
            ["/images/care/atlas-5-2.webp", tr({ ar: "العلاج التخصصي", en: "Specialist medical care" }, locale), tr({ ar: "المستشفيات والتخصصات الجراحية والطبية", en: "Hospitals, surgery and medical specialties" }, locale), "/specialties"],
            ["/images/care/atlas-6-0.webp", tr({ ar: "التجميل الطبي والجراحة التجميلية", en: "Medical aesthetics & plastic surgery" }, locale), tr({ ar: "مراكز متخصصة للوجه والجسم والبشرة والأسنان", en: "Specialty centres for face, body, skin and dentistry" }, locale), "/aesthetics"],
            ["/images/places/wellness-cinema.webp", tr({ ar: "الصحة والعافية وطول العمر الصحي", en: "Wellness & healthspan" }, locale), tr({ ar: "الوقاية والأيض والقدرة الصحية وجودة الحياة", en: "Prevention, metabolism, function and quality of life" }, locale), "/wellness"],
          ].map(([src, title, text, href], i) => (
            <Link key={href} href={L(href)} className="path reveal" style={{ ["--d" as string]: i }}>
              <span className="path__media">
                <Pic src={src} alt="" sizes="(min-width: 900px) 32vw, 90vw" />
              </span>
              <span className="path__num">0{i + 1}</span>
              <b>{title}</b>
              <span>{text}</span>
              <em>
                {t.explorePathway} <Arrow />
              </em>
            </Link>
          ))}
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap split">
          <figure className="split__media reveal-img">
            <Pic src="/images/care/atlas-5-0.webp" alt={t.hospImgAlt} sizes="(min-width: 900px) 50vw, 100vw" />
          </figure>
          <div className="split__copy reveal">
            <p className="eyebrow">{t.hospEyebrow}</p>
            <h2 className="h2">{t.hospTitle}</h2>
            <p className="lead">{t.hospLead}</p>
            <ul className="namelist">
              {hospitals.map((h) => (
                <li key={h.id}>
                  <Link href={L(`/hospitals#${h.id}`)}>{tr(h.name, locale)}</Link>
                </li>
              ))}
            </ul>
            <div className="actions">
              <Link className="btn" href={L("/hospitals")}>
                {t.heroCta2} <Arrow />
              </Link>
              <Link className="btn btn--ghost" href={L("/plan")}>
                {t.helpChoose}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <Head eyebrow={t.approachEyebrow} title={t.approachTitle} lead={t.approachLead} />
        <div className="approach">
          <figure className="approach__story reveal">
            <Pic src="/images/story/team-history.webp" alt={t.approachImgAlt} sizes="(min-width: 900px) 55vw, 100vw" />
            <figcaption>
              <span>{t.approachCaption}</span>
              <b>{t.approachCardTitle}</b>
              <p>{t.approachCardText}</p>
              <Link className="textlink" href={L("/team")}>
                {t.meetTeam} <Arrow />
              </Link>
            </figcaption>
          </figure>
          <ol className="approach__points">
            {[
              [t.approach1, t.approach1Text],
              [t.approach2, t.approach2Text],
              [t.approach3, t.approach3Text],
            ].map(([h, p], i) => (
              <li key={h} className="reveal" style={{ ["--d" as string]: i }}>
                <span className="num">0{i + 1}</span>
                <b>{h}</b>
                <p>{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <Head eyebrow={t.specEyebrow} title={t.specTitle} lead={t.specLead} />
          <div className="sgrid">
            {FEATURED.map((id, i) => (
              <SpecCard key={id} s={specialty(id)} locale={locale} t={t} i={i} />
            ))}
          </div>
          <p className="center">
            <Link className="btn btn--ghost" href={L("/specialties")}>
              {t.allSpecialties} · 16 <Arrow />
            </Link>
          </p>
        </div>
      </section>

      <section className="section wrap">
        <Head eyebrow={t.destEyebrow} title={t.destTitle} lead={t.destLead} />
        <div className="dests">
          {countries.map((c, i) => (
            <Link key={c.key} href={L(`/destinations#${c.key.toLowerCase()}`)} className={`dest reveal${i === 0 ? " dest--main" : ""}`} style={{ ["--d" as string]: i }}>
              <span className="dest__media">
                <Pic src={PLACE[c.key]} alt={alt[c.key]} sizes="(min-width: 900px) 40vw, 90vw" />
              </span>
              <span className="dest__tag">{tr(c.tag, locale)}</span>
              <b>{tr(c.name, locale)}</b>
              <span className="dest__text">{tr(c.desc, locale)}</span>
              <em>
                {t.exploreCareIn} {tr(c.name, locale)} <Arrow />
              </em>
            </Link>
          ))}
        </div>
      </section>

      <section className="section section--navy">
        <div className="wrap">
          <Head eyebrow={t.journeyEyebrow} title={t.journeyTitle} lead={t.journeyLead} />
          <ol className="steps">
            {journey.map(([h, p], i) => (
              <li key={i} className="reveal" style={{ ["--d" as string]: i }}>
                <span className="steps__n">{i + 1}</span>
                <b>{tr(h, locale)}</b>
                <p>{tr(p, locale)}</p>
              </li>
            ))}
          </ol>
          <div className="family">
            <figure className="family__media reveal-img">
              <Pic src="/images/places/bangkok-night.webp" alt={t.nightAlt} sizes="(min-width: 900px) 45vw, 100vw" />
            </figure>
            <div className="family__copy reveal">
              <p className="eyebrow eyebrow--light">{t.familyEyebrow}</p>
              <h3 className="h2">{t.familyTitle}</h3>
              <p className="lead">{t.familyText}</p>
              <dl className="family__list">
                <div>
                  <dt>{t.careBefore}</dt>
                  <dd>{t.familyBefore}</dd>
                </div>
                <div>
                  <dt>{t.duringStay}</dt>
                  <dd>{t.duringText}</dd>
                </div>
                <div>
                  <dt>{t.afterHome}</dt>
                  <dd>{t.afterText}</dd>
                </div>
              </dl>
              <Link className="btn btn--light" href={L("/plan")}>
                {t.familyCta} <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap faqwrap">
        <Head eyebrow={t.faqEyebrow} title={t.faqTitle} />
        <Faq items={faqs} locale={locale} />
      </section>

      <section className="wrap">
        <div className="partner reveal">
          <div>
            <h2 className="h3">{t.partnerTitle}</h2>
            <p>{t.partnerText}</p>
          </div>
          <Link className="btn btn--ghost" href={L("/partners")}>
            {t.partnerCta} <Arrow />
          </Link>
        </div>
      </section>

      <EnquiryBand locale={locale} t={t} />
    </>
  );
}
