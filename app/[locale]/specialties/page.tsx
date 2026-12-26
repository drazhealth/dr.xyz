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
      <PageHero crumbs={[{ href: L(""), label: t.home }, { label: t.specialties }]} eyebrow={t.specEyebrow} title={t.specTitle} lead={t.specLead} image="/images/real/mustafa-surgery.webp" imageAlt={locale === "ar" ? "د. مصطفى الخفاجي مع فريقه في غرفة العمليات" : "Dr. Mustafa Al-Khafaji with his team in the operating theatre"} />
      <section className="section wrap">
        <SpecialtyGrid items={specialties} cats={categories} locale={locale} t={t} />
      </section>
      <EnquiryBand locale={locale} t={t} />
    </>
  );
}
