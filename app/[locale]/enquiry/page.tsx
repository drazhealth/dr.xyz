import EnquiryForm from "@/components/EnquiryForm";
import { WaIcon } from "@/components/Icon";
import { PageHero } from "@/components/ui";
import { choices, countries, providers, specialties } from "@/lib/content";
import { pageOf, titleOf } from "@/lib/page";
import { site } from "@/lib/site";

type P = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: P) => titleOf(params, (t) => t.bookTitle);

export default async function Enquiry({ params }: P) {
  const { locale, t, L } = await pageOf(params);
  const d = {
    specs: specialties.map((s) => [s.id, s.title] as [string, typeof s.title]),
    providers: providers.filter((p) => p.kind === "hospital").map((p) => [p.id, p.name] as [string, typeof p.name]),
    countries: countries.map((c) => ({ key: c.key, name: c.name })),
    travel: choices.travel,
    support: choices.support,
    whatsapp: site.whatsapp,
  };
  return (
    <>
      <PageHero crumbs={[{ href: L(""), label: t.home }, { label: t.bookTitle }]} eyebrow={t.bookEyebrow} title={t.bookTitle} lead={t.bookLead} />
      <section className="section section--tight wrap enq">
        <EnquiryForm d={d} locale={locale} t={t} />
        <aside className="enq__side">
          <ul className="ticks">
            <li>{t.enqP1}</li>
            <li>{t.enqP2}</li>
            <li>{t.enqP3}</li>
          </ul>
          <a className="enq__phone" href={site.phoneHref} dir="ltr">
            {site.phone}
          </a>
          <a className="btn btn--ghost" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener">
            <WaIcon size={20} /> WhatsApp
          </a>
          <p className="small">{t.emergency}</p>
        </aside>
      </section>
    </>
  );
}
