import Link from "next/link";
import { Arrow, Crumbs, EnquiryBand, Pic } from "@/components/ui";
import { countries } from "@/lib/content";
import { Flag, isFlag } from "@/components/Flag";
import { tr } from "@/lib/i18n";
import { pageOf, titleOf } from "@/lib/page";

type P = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: P) => titleOf(params, (t) => t.destEyebrow);
const HERO: Record<string, string> = { TH: "/images/places/bangkok-sunset.webp", MY: "/images/places/kuala-lumpur.webp", DE: "/images/places/dusseldorf.webp" };
const PLACE: Record<string, string> = { TH: "/images/real/thailand-islands.webp", MY: "/images/places/kuala-lumpur.webp", DE: "/images/places/dusseldorf.webp" };

export default async function Destinations({ params }: P) {
  const { locale, t, L } = await pageOf(params);
  const alt: Record<string, string> = { TH: t.altTH, MY: t.altMY, DE: t.altDE };
  return (
    <>
      <section className="dhero">
        <div className="xwrap">
          <div className="dhero__copy">
            <Crumbs items={[{ href: L(""), label: t.home }, { label: t.destEyebrow }]} />
            <p className="kicker">{t.destEyebrow}</p>
            <h1 className="dhero__title">{t.destTitle}</h1>
            <p className="dhero__lead">{t.destLead}</p>
          </div>
          <ul className="dhero__grid">
            {countries.map((c) => (
              <li key={c.key}>
                <a href={`#${c.key.toLowerCase()}`} className="dhero__tile">
                  <Pic src={HERO[c.key]} alt={alt[c.key]} eager sizes="(min-width: 900px) 400px, 33vw" />
                  <span className="dhero__cap">
                    <small>{tr(c.tag, locale)}</small>
                    <b>
                      {isFlag(c.key) && <Flag code={c.key} />}
                      {tr(c.name, locale)}
                    </b>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap">
        {countries.map((c) => (
          <article key={c.key} id={c.key.toLowerCase()} className="country">
            <figure className="country__media reveal-img">
              <Pic src={PLACE[c.key]} alt={alt[c.key]} sizes="(min-width: 900px) 50vw, 100vw" />
            </figure>
            <div className="reveal">
              <p className="eyebrow">
                {tr(c.tag, locale)} · {tr(c.city, locale)}
              </p>
              <h2 className="h2">
                {isFlag(c.key) && <Flag code={c.key} />}{tr(c.name, locale)}
              </h2>
              <p className="lead">{tr(c.desc, locale)}</p>
              <ul className="ticks">
                {c.list.map((x, i) => (
                  <li key={i}>{tr(x, locale)}</li>
                ))}
              </ul>
              <div className="actions">
                <Link className="btn" href={L(`/enquiry?dest=${c.key}`)}>
                  {t.exploreCareIn} {tr(c.name, locale)} <Arrow />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>
      <EnquiryBand locale={locale} t={t} />
    </>
  );
}
