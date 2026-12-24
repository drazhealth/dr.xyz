import Link from "next/link";
import { Arrow, Disclaimer, EnquiryBand, Head, PageHero, Pic, ProviderCard } from "@/components/ui";
import { aestheticPaths, providers } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { pageOf, titleOf } from "@/lib/page";

type P = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: P) => titleOf(params, (t) => t.navAesthetics);

export default async function Aesthetics({ params }: P) {
  const { locale, t, L } = await pageOf(params);
  return (
    <>
      <PageHero crumbs={[{ href: L(""), label: t.home }, { label: t.navAesthetics }]} eyebrow={t.aesEyebrow} title={t.aesTitle} lead={t.aesLead} image="/images/care/atlas-6-0.webp" imageAlt="">
        <div className="actions">
          <Link className="btn" href={L("/enquiry?care=aesthetic")}>
            {t.ctaRequest} <Arrow />
          </Link>
        </div>
      </PageHero>
      <section className="section wrap">
        <div className="mini">
          {aestheticPaths.map((a, i) => (
            <Link key={i} href={L(`/specialties/${a.id}`)} className="reveal" style={{ ["--d" as string]: i }}>
              <Pic src={a.image} alt="" sizes="(min-width: 900px) 25vw, 50vw" />
              <b>{tr(a.title, locale)}</b>
              <p>{tr(a.desc, locale)}</p>
              <em>
                {t.explorePathway} <Arrow />
              </em>
            </Link>
          ))}
        </div>
      </section>
      <section className="section section--tint">
        <div className="wrap">
          <Head eyebrow={t.plasticEyebrow} title={t.aesProvidersTitle} lead={t.aesProvidersLead} />
          <div className="pgrid">
            {providers
              .filter((p) => p.kind === "aesthetic")
              .map((p, i) => (
                <div key={p.id} id={p.id} className="pslot">
                  <ProviderCard p={p} locale={locale} t={t} i={i} />
                </div>
              ))}
          </div>
          <div className="callout reveal">
            <b>{t.aesBeforeTitle}</b>
            <p>
              {t.aesBeforeText}{" "}
              <a href="https://www.cdc.gov/yellow-book/hcp/health-care-abroad/medical-tourism.html" target="_blank" rel="noopener">
                {t.cdc}
              </a>
            </p>
          </div>
          <Disclaimer t={t} />
        </div>
      </section>
      <EnquiryBand locale={locale} t={t} care="aesthetic" />
    </>
  );
}
