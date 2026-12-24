import Compass from "@/components/Compass";
import { PageHero } from "@/components/ui";
import { choices, countries, programme, specialties } from "@/lib/content";
import { pageOf, titleOf } from "@/lib/page";

type P = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: P) => titleOf(params, (t) => t.compassTitle);

export default async function Plan({ params }: P) {
  const { locale, t, L } = await pageOf(params);
  const prog = Object.fromEntries(specialties.map((s) => [s.id, programme(s.id)]).filter(([, v]) => v));
  const d = {
    specs: specialties.filter((s) => prog[s.id]).map((s) => [s.id, s.title] as [string, typeof s.title]),
    prog,
    countries: countries.map((c) => ({ key: c.key, flag: c.flag, name: c.name })),
    purpose: choices.purpose,
    travel: choices.travel,
    companion: choices.companion,
    support: choices.support,
    stages: choices.stages,
  };
  return (
    <>
      <PageHero crumbs={[{ href: L(""), label: t.home }, { label: t.compassTitle }]} title={t.compassTitle} lead={t.compassLead} />
      <section className="section section--tight wrap">
        <Compass d={d} locale={locale} t={t} />
      </section>
    </>
  );
}
