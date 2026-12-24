import EnquiryForm from "@/components/EnquiryForm";
import { WaIcon } from "@/components/Icon";
import Link from "next/link";
import { CircleCheck, Phone } from "lucide-react";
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
  const ar = locale === "ar";
  return (
    <section className="enq2">
      <div className="xwrap">
        <nav className="enq2__crumbs" aria-label="breadcrumb">
          <Link href={L("")}>{t.home}</Link> <span aria-hidden="true">/</span> <span>{t.bookTitle}</span>
        </nav>
        <div className="enq2__grid">
          <EnquiryForm d={d} locale={locale} t={t} />
          <aside className="enq2__side">
            <p className="kicker">{t.bookEyebrow}</p>
            <h1 className="enq2__title">{t.bookTitle}</h1>
            <ul className="enq2__ticks">
              {[t.enqP1, t.enqP2, t.enqP3].map((x) => (
                <li key={x}>
                  <CircleCheck size={18} strokeWidth={2} aria-hidden="true" />
                  {x}
                </li>
              ))}
            </ul>
            <div className="enq2__contact">
              <p>{ar ? "تفضّل التواصل مباشرة؟" : "Prefer to talk directly?"}</p>
              <a href={site.phoneHref} dir="ltr">
                <Phone size={18} strokeWidth={1.75} aria-hidden="true" />
                {site.phone}
              </a>
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener">
                <WaIcon size={20} />
                WhatsApp
              </a>
            </div>
            <p className="enq2__fine">{t.emergency}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
