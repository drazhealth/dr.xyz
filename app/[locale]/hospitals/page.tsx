import HospitalDirectory from "@/components/HospitalDirectory";
import { Disclaimer, EnquiryBand, Head, PageHero, Pic } from "@/components/ui";
import { providers } from "@/lib/content";
import { pageOf, titleOf } from "@/lib/page";

type P = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: P) => titleOf(params, (t) => t.navHospitals);

export default async function Hospitals({ params }: P) {
  const { locale, t, L } = await pageOf(params);
  const env = [t.env1, t.env2, t.env3, t.env4];
  return (
    <>
      <PageHero crumbs={[{ href: L(""), label: t.home }, { label: t.navHospitals }]} eyebrow={t.hospEyebrow} title={t.hospTitle} lead={t.hospLead} image="/images/care/atlas-5-0.webp" imageAlt={t.hospImgAlt} />
      <section className="section wrap">
        <Head title={t.envTitle} lead={t.envLead} />
        <div className="gallery">
          {env.map((label, i) => (
            <figure key={label} className="reveal" style={{ ["--d" as string]: i }}>
              <Pic src={`/images/care/atlas-7-${i}.webp`} alt="" sizes="(min-width: 900px) 25vw, 50vw" />
              <figcaption>{label}</figcaption>
            </figure>
          ))}
        </div>
        <p className="note">{t.envNote}</p>
      </section>
      <section className="section section--tint">
        <div className="wrap">
          <Head eyebrow={t.thailand} title={t.allHospitals} />
          <HospitalDirectory items={providers.filter((p) => p.kind === "hospital")} locale={locale} t={t} />
          <Disclaimer t={t} />
        </div>
      </section>
      <EnquiryBand locale={locale} t={t} />
    </>
  );
}
