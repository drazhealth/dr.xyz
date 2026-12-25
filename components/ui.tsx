import Signature from "@/components/Signature";
import Link from "next/link";
import { SpecIcon, WaIcon } from "@/components/Icon";
import type { ReactNode } from "react";
import { Building2, Leaf, Sparkles } from "lucide-react";
import { img, type Provider, type Specialty } from "@/lib/content";
import { tr, type Bi, type Locale, type UI } from "@/lib/i18n";
import { site, wa } from "@/lib/site";

export const Arrow = () => (
  <span className="arr" aria-hidden="true">
    →
  </span>
);

export function Pic({ src, alt = "", className, eager, sizes }: { src: string; alt?: string; className?: string; eager?: boolean; sizes?: string }) {
  const i = img(src);
  return <img className={className} src={i.src} width={i.width} height={i.height} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" sizes={sizes} />;
}

export function Head({ eyebrow, title, lead, side, as: H = "h2", center }: { eyebrow?: string; title: string; lead?: string; side?: ReactNode; as?: "h1" | "h2"; center?: boolean }) {
  return (
    <div className={`head reveal${center ? " head--center" : ""}${lead && !center ? " head--split" : ""}`}>
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <H className={H === "h1" ? "h1" : "h2"}>{title}</H>
      </div>
      {(lead || side) && (
        <div className="head__side">
          {lead && <p className="lead">{lead}</p>}
          {side}
        </div>
      )}
    </div>
  );
}

export function Crumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {items.map((x, i) => (
        <span key={i}>
          {x.href ? <Link href={x.href}>{x.label}</Link> : <span aria-current="page">{x.label}</span>}
        </span>
      ))}
    </nav>
  );
}

/** Page header for inner pages: words on one side, a picture on the other. */
export function PageHero({ crumbs, eyebrow, title, lead, image, imageAlt, children }: { crumbs: { href?: string; label: string }[]; eyebrow?: string; title: string; lead?: string; image?: string; imageAlt?: string; children?: ReactNode }) {
  return (
    <section className={`phero${image ? "" : " phero--plain"}`}>
      <div className="phero__copy">
        <Crumbs items={crumbs} />
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="h1 phero__title">{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
      {image && (
        <figure className="phero__media">
          <Pic src={image} alt={imageAlt} eager sizes="(min-width: 900px) 50vw, 100vw" />
        </figure>
      )}
    </section>
  );
}

export function SpecCard({ s, locale, t, i = 0 }: { s: Specialty; locale: Locale; t: UI; i?: number }) {
  return (
    <Link href={`/${locale}/specialties/${s.id}`} className="scard reveal" style={{ ["--d" as string]: i % 3 }}>
      <span className="scard__body">
        <span className="scard__icon">
          <SpecIcon id={s.id} />
        </span>
        <b>{tr(s.title, locale)}</b>
        <span>{tr(s.short, locale)}</span>
        <em>
          {t.exploreSpecialty} <Arrow />
        </em>
      </span>
    </Link>
  );
}

export function ProviderCard({ p, locale, t, i = 0 }: { p: Provider; locale: Locale; t: UI; i?: number }) {
  const photo = p.photo ? `/images/hospitals/${p.photo.replace(/\.\w+$/, "")}.webp` : null;
  return (
    <article className="pcard pcard--photo reveal" style={{ ["--d" as string]: i % 3 }}>
      {photo ? (
        <figure className="pcard__media">
          <Pic src={photo} alt={tr(p.name, locale)} sizes="(min-width: 900px) 45vw, 90vw" />
          <figcaption>{t.actualPhoto}</figcaption>
        </figure>
      ) : (
        <div className="pcard__media pcard__media--brand" aria-hidden="true">
          <Signature id={`pc-${p.id}`} className="pcard__sign" />
          <span className="pcard__ph">
            {p.kind === "aesthetic" ? <Sparkles size={26} strokeWidth={1.5} /> : p.kind === "wellness" ? <Leaf size={26} strokeWidth={1.5} /> : <Building2 size={26} strokeWidth={1.5} />}
          </span>
          <span className="pcard__phname" lang="en" dir="ltr">{p.en}</span>
        </div>
      )}
      <div className="pcard__body">
        <p className="pcard__where">
          <span>{tr(p.district, locale)}</span>
          <span>{t.thailand}</span>
        </p>
        <h3>{tr(p.name, locale)}</h3>
        {locale === "ar" && <p className="pcard__en" lang="en" dir="ltr">{p.en}</p>}
        <p className="pcard__text">{tr(p.summary, locale)}</p>
        <ul className="tags">
          {p.tags[locale].map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <div className="pcard__actions">
          <Link className="btn btn--sm" href={`/${locale}/enquiry?provider=${p.id}`}>
            {t.requestCoord}
          </Link>
          <a className="textlink" href={p.source} target="_blank" rel="noopener">
            {t.official}
          </a>
        </div>
      </div>
    </article>
  );
}

export function Faq({ items, locale }: { items: [Bi, Bi][]; locale: Locale }) {
  return (
    <div className="faq">
      {items.map(([q, a], i) => (
        <details key={i} className="reveal">
          <summary>
            <span>{tr(q, locale)}</span>
            <i aria-hidden="true" />
          </summary>
          <p>{tr(a, locale)}</p>
        </details>
      ))}
    </div>
  );
}

export function Disclaimer({ t }: { t: UI }) {
  return <p className="disclaimer">{t.disclaimer}</p>;
}

/** Closing band on every page: start an enquiry, call or WhatsApp. */
export function EnquiryBand({ locale, t, care }: { locale: Locale; t: UI; care?: string }) {
  return (
    <section className="band">
      <div className="band__in reveal">
        <Signature id={`band-${care ?? "x"}`} className="band__sign is-writing" />
        <div>
          <p className="eyebrow eyebrow--light">{t.enqEyebrow}</p>
          <h2 className="h2">{t.enqTitle}</h2>
          <ul className="band__points">
            <li>{t.enqP1}</li>
            <li>{t.enqP2}</li>
            <li>{t.enqP3}</li>
          </ul>
        </div>
        <div className="band__actions">
          <Link className="btn btn--light" href={`/${locale}/enquiry${care ? `?care=${care}` : ""}`}>
            {t.startEnquiry} <Arrow />
          </Link>
          <a className="btn btn--outline-light" href={wa()} target="_blank" rel="noopener">
            <WaIcon size={20} /> WhatsApp
          </a>
          <a className="band__phone" href={site.phoneHref}>
            {t.callOffice} · <bdi dir="ltr">{site.phone}</bdi>
          </a>
          <p className="band__note">{t.emergency}</p>
        </div>
      </div>
    </section>
  );
}
