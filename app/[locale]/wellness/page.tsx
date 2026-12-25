import Link from "next/link";
import { Arrow, Disclaimer, EnquiryBand, Head, PageHero, Pic, ProviderCard } from "@/components/ui";
import { pillars, providers } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { pageOf, titleOf } from "@/lib/page";

type P = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: P) => titleOf(params, (t) => t.navWellness);

export default async function Wellness({ params }: P) {
  const { locale, t, L } = await pageOf(params);
  return (
    <>
      <PageHero crumbs={[{ href: L(""), label: t.home }, { label: t.navWellness }]} eyebrow={t.wellEyebrow} title={t.wellTitle} lead={t.wellLead} image="/images/real/brain-scan.webp" imageAlt={tr({ ar: "جهاز فحص لصحة الدماغ أمام شاشة تحليل", en: "Brain wellness scanning headset in front of an analysis screen" }, locale)}>
        <div className="actions">
          <Link className="btn" href={L("/specialties/wellness")}>
            {t.wellCta1} <Arrow />
          </Link>
          <Link className="btn btn--ghost" href={L("/enquiry?care=check")}>
            {t.wellCta2}
          </Link>
        </div>
      </PageHero>
      <section className="section wrap">
        <Head eyebrow={t.integratedEyebrow} title={t.pathwaysTitle} lead={t.pathwaysNote} />
        <div className="mini mini--5">
          {pillars.map((p, i) => (
            <div key={i} className="reveal" style={{ ["--d" as string]: i }}>
              <b>{tr(p.title, locale)}</b>
              <p>{tr(p.description, locale)}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="section wrap wgal-sec">
        <ul className="wgal">
          {[
            { src: "/images/real/colon-therapy.webp", ar: "غرفة جلسات تنظيف القولون", en: "Colon cleansing therapy room", k: "colon" },
            { src: "/images/real/aps-machine.webp", ar: "أجهزة علاجية في مركز العافية", en: "Wellness treatment devices", k: "aps" },
            { src: "/images/real/facial-spa.webp", ar: "جلسة عناية بالبشرة", en: "Facial care session", k: "spa" },
            { src: "/images/real/facial-guasha.webp", ar: "تدليك الوجه بحجر غوا شا", en: "Gua sha facial massage", k: "gua" },
          ].map((g, i) => (
            <li key={g.k} className={`wgal__item wgal__item--${g.k} reveal`} style={{ ["--d" as string]: i }}>
              <Pic src={g.src} alt={tr({ ar: g.ar, en: g.en }, locale)} sizes="(min-width: 900px) 300px, 50vw" />
            </li>
          ))}
        </ul>
      </section>
      <section className="section section--tint">
        <div className="wrap split">
          <figure className="split__media reveal-img">
            <Pic src="/images/story/oxyz-training.webp" alt={tr({ ar: "تدريب فريق خدمة المرضى من خبرة الفريق السابقة في ماليزيا", en: "Patient-service team training from the team’s previous experience in Malaysia" }, locale)} sizes="(min-width: 900px) 50vw, 100vw" />
          </figure>
          <div className="split__copy reveal">
            <p className="eyebrow">{t.opsEyebrow}</p>
            <h2 className="h2">{t.opsTitle}</h2>
            <p className="lead">{t.opsText}</p>
          </div>
        </div>
      </section>
      <section className="section wrap">
        <Head eyebrow={t.wbEyebrow} title={t.wbTitle} lead={t.wbLead} />
        <div className="pgrid pgrid--two">
          {providers
            .filter((p) => p.kind === "wellness")
            .map((p, i) => (
              <div key={p.id} id={p.id} className="pslot">
                <ProviderCard p={p} locale={locale} t={t} i={i} />
              </div>
            ))}
        </div>
        <Disclaimer t={t} />
      </section>
      <EnquiryBand locale={locale} t={t} care="wellness" />
    </>
  );
}
