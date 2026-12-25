import SpecialtyGrid from "@/components/SpecialtyGrid";
import { EnquiryBand, PageHero } from "@/components/ui";
import { categories, specialties } from "@/lib/content";
import { pageOf, titleOf } from "@/lib/page";

type P = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: P) => titleOf(params, (t) => t.navSpecialties);

export default async function Specialties({ params }: P) {
  const { locale, t, L } = await pageOf(params);
  return (
    <>
      <PageHero crumbs={[{ href: L(""), label: t.home }, { label: t.specialties }]} eyebrow={t.specEyebrow} title={t.specTitle} lead={t.specLead} image="/images/story/germany-lab.webp" imageAlt={locale === "ar" ? "أطباء من فريقنا خلال زيارة مهنية إلى مختبر طبي في ألمانيا" : "Our physicians on a professional visit to a medical laboratory in Germany"} />
      <section className="section wrap">
        <SpecialtyGrid items={specialties} cats={categories} locale={locale} t={t} />
      </section>
      <EnquiryBand locale={locale} t={t} />
    </>
  );
}
