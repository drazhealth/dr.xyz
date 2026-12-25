import Compass from "@/components/Compass";
import Link from "next/link";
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
    <section className="enq2">
      <div className="xwrap">
        <nav className="enq2__crumbs" aria-label="breadcrumb">
          <Link href={L("")}>{t.home}</Link> <span aria-hidden="true">/</span> <span>{t.compassTitle}</span>
        </nav>
        <header className="pl__intro">
          <h1 className="enq2__title">{t.compassTitle}</h1>
          <p>{locale === "ar" ? "ثلاث خطوات قصيرة، وتحصل على خريطة رحلة وقائمة بما تسأل عنه قبل السفر. دون اسم أو تقارير طبية." : "Three short steps for a journey roadmap and a list of what to ask before you travel. No name or medical records needed."}</p>
        </header>
        <Compass d={d} locale={locale} t={t} />
      </div>
    </section>
  );
}
