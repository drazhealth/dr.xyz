import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, EnquiryBand, Faq, Head, PageHero, SpecCard } from "@/components/ui";
import { careSteps, specialties, specialty } from "@/lib/content";
import { isLocale, locales, tr, uiOf, type Locale } from "@/lib/i18n";

type P = { params: Promise<{ locale: string; id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => locales.flatMap((locale) => specialties.map((s) => ({ locale, id: s.id })));

export async function generateMetadata({ params }: P) {
  const { locale, id } = await params;
  const s = specialty(id);
  if (!s || !isLocale(locale)) return {};
  return { title: tr(s.title, locale), description: tr(s.intro, locale) };
}

export default async function SpecialtyPage({ params }: P) {
  const { locale: raw, id } = await params;
  const locale = (isLocale(raw) ? raw : "ar") as Locale;
  const s = specialty(id);
  if (!s) notFound();
  const t = uiOf(locale);
  const L = (p: string) => `/${locale}${p}`;
  const others = specialties.filter((x) => x.id !== s.id && x.group === s.group).slice(0, 3);
  const more = others.length < 3 ? [...others, ...specialties.filter((x) => x.id !== s.id && !others.includes(x)).slice(0, 3 - others.length)] : others;

  return (
    <>
      <PageHero crumbs={[{ href: L(""), label: t.home }, { href: L("/specialties"), label: t.specialties }, { label: tr(s.title, locale) }]} eyebrow={t.specPageEyebrow} title={tr(s.title, locale)} lead={tr(s.intro, locale)} image={s.image} imageAlt="">
        <div className="actions">
          <Link className="btn" href={L(`/enquiry?care=${s.id}`)}>
            {t.ctaRequest} <Arrow />
          </Link>
          <Link className="btn btn--ghost" href={L(`/plan?care=${s.id}`)}>
            {t.ctaPlan}
          </Link>
        </div>
        <p className="badges">{t.specPageBadges}</p>
      </PageHero>

      <section className="section wrap">
        <Head eyebrow={t.scopeEyebrow} title={t.scopeTitle} lead={t.scopeNote} />
        <div className="opts">
          {s.options.map((o, i) => (
            <div key={i} className="opt reveal" style={{ ["--d" as string]: i }}>
              <span className="num">0{i + 1}</span>
              <b>{tr(o.title, locale)}</b>
              <p>{tr(o.description, locale)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <Head eyebrow={t.prepEyebrow} title={t.prepTitle} lead={t.prepNote} />
          <div className="prep">
            <div className="prep__card reveal">
              <h3>{t.prepEyebrow}</h3>
              <ul className="ticks">
                {s.records[locale].map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div className="prep__card prep__card--navy reveal" style={{ ["--d" as string]: 1 }}>
              <h3>{t.questionsTitle}</h3>
              <ol className="qs">
                {s.questions[locale].map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
            </div>
          </div>
          {tr(s.note, locale) && <p className="alert">{tr(s.note, locale)}</p>}
        </div>
      </section>

      <section className="section wrap">
        <Head eyebrow={t.coordEyebrow} title={t.coordTitle} />
        <div className="cols3">
          {careSteps.map(([h, p], i) => (
            <div key={i} className="reveal" style={{ ["--d" as string]: i }}>
              <b>{tr(h, locale)}</b>
              <p>{tr(p, locale)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap faqwrap">
          <Head title={t.specFaqTitle} />
          <Faq items={s.faq.map((f) => [f.title, f.description])} locale={locale} />
          <p className="edu">{t.eduNote}</p>
          {s.sources?.length > 0 && (
            <div className="sources">
              <h3>{t.sourcesTitle}</h3>
              <ul>
                {s.sources.map(([label, url]) => (
                  <li key={url}>
                    <a href={url} target="_blank" rel="noopener" lang="en" dir="ltr">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section className="section wrap">
        <Head title={t.otherTitle} side={<Link className="textlink" href={L("/specialties")}>{t.allSpecialties} <Arrow /></Link>} />
        <div className="sgrid">
          {more.map((x, i) => (
            <SpecCard key={x.id} s={x} locale={locale} t={t} i={i} />
          ))}
        </div>
      </section>

      <EnquiryBand locale={locale} t={t} care={s.id} />
    </>
  );
}
