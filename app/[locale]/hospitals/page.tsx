import HospitalDirectory from "@/components/HospitalDirectory";
import { Disclaimer, EnquiryBand, Head, PageHero } from "@/components/ui";
import { tr } from "@/lib/i18n";
import { providers } from "@/lib/content";
import { pageOf, titleOf } from "@/lib/page";

type P = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: P) => titleOf(params, (t) => t.navHospitals);

export default async function Hospitals({ params }: P) {
  const { locale, t, L } = await pageOf(params);
  return (
    <>
      <PageHero crumbs={[{ href: L(""), label: t.home }, { label: t.navHospitals }]} eyebrow={t.hospEyebrow} title={t.hospTitle} lead={t.hospLead} image="/images/hospitals/bumrungrad.webp" imageAlt={tr({ ar: "مستشفى بومرنغراد الدولي، بانكوك", en: "Bumrungrad International Hospital, Bangkok" }, locale)} />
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
