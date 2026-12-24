import Link from "next/link";
import { Arrow, EnquiryBand, Head, PageHero, Pic } from "@/components/ui";
import { doctors, ops, portrait, portraitStyle, type Person } from "@/lib/content";
import { tr, type Locale, type UI } from "@/lib/i18n";
import { pageOf, titleOf } from "@/lib/page";

type P = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: P) => titleOf(params, (t) => t.navTeam);

/** Photos from the Dr.xyz hospital partnership proposal (team, events and previous centres). */
const ALBUM: [string, string, string][] = [
  ["team-history", "Don Adams with the OXYZ Health & Wellness team in Malaysia", "دون آدامز مع فريق OXYZ للصحة والعافية في ماليزيا"],
  ["germany-history", "Physicians on a professional visit in Germany", "أطباء في زيارة مهنية إلى ألمانيا"],
  ["symposium", "OXYZ International Symposium 2025, Kuala Lumpur and Johor Bahru", "ندوة OXYZ الدولية 2025، كوالالمبور وجوهور بارو"],
  ["don-conference", "Don at an OXYZ international training programme", "دون في برنامج تدريب دولي لـ OXYZ"],
  ["indonesia-expo", "The medical travel team at an exhibition in Indonesia", "فريق السفر الطبي في معرض بإندونيسيا"],
  ["germany-lab", "Meeting colleagues and visiting a laboratory in Germany", "لقاء الزملاء وزيارة مختبر في ألمانيا"],
  ["fotona-2026", "Fotona Laser Experts Appreciation Night 2026", "أمسية تكريم خبراء ليزر Fotona 2026"],
  ["oxyz-training", "A clinical team training session at OXYZ", "جلسة تدريب للفريق السريري في OXYZ"],
];

function PersonCard({ p, locale, t, i }: { p: Person; locale: Locale; t: UI; i: number }) {
  const ph = portrait(p.photo);
  return (
    <article className="tcard reveal" style={{ ["--d" as string]: i % 3 }}>
      <div className="tcard__photo">
        <img src={ph.src} width={ph.width} height={ph.height} alt={tr(p.name, locale)} loading="lazy" style={portraitStyle(p.photo)} />
      </div>
      <div className="tcard__copy">
        <span className="tcard__loc">{tr(p.location ?? p.focus, locale)}</span>
        <h3>{tr(p.name, locale)}</h3>
        <p className="tcard__title">{tr(p.title, locale)}</p>
        <p>{tr(p.experience, locale)}</p>
        {p.role && (
          <div className="tcard__role">
            <b>{t.role}</b>
            <p>{tr(p.role, locale)}</p>
          </div>
        )}
      </div>
    </article>
  );
}

export default async function Team({ params }: P) {
  const { locale, t, L } = await pageOf(params);
  const don = portrait("portrait-don.jpg");
  return (
    <>
      <PageHero crumbs={[{ href: L(""), label: t.home }, { label: t.navTeam }]} eyebrow={t.teamEyebrow} title={t.teamTitle} lead={t.teamLead} image="/images/story/team-bangkok.webp" imageAlt="Dr.xyz" />

      <section className="section wrap">
        <article className="leader reveal">
          <div className="leader__photo">
            <img src={don.src} width={don.width} height={don.height} alt="Don Adams" />
          </div>
          <div className="leader__copy">
            <span className="loc">{t.donEyebrow}</span>
            <h2>
              Don Adams {locale === "ar" && <small>دون آدامز</small>}
            </h2>
            <p className="leader__title">{t.donTitle}</p>
            <p>{t.donBio}</p>
            <div className="leader__facts">
              <div>
                <b dir="ltr">15+</b>
                <span>{t.donF1}</span>
              </div>
              <div>
                <b>4</b>
                <span>{t.donF2}</span>
              </div>
              <div>
                <b>4</b>
                <span>{t.donF3}</span>
              </div>
            </div>
            <p className="leader__role">{t.donRole}</p>
          </div>
        </article>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <Head title={t.medTitle} lead={t.medLead} />
          <div className="tcards tcards--4">
            {doctors.map((p, i) => (
              <PersonCard key={i} p={p} locale={locale} t={t} i={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap">
        <Head title={t.opsTeamTitle} lead={t.opsTeamLead} />
        <div className="tcards">
          {ops.map((p, i) => (
            <PersonCard key={i} p={p} locale={locale} t={t} i={i} />
          ))}
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <Head eyebrow={t.approachCaption} title={t.storyTitle} lead={t.storyText} />
          <div className="album">
            {ALBUM.map(([f, en, ar], i) => (
              <figure key={f} className="reveal" style={{ ["--d" as string]: i % 3 }}>
                <Pic src={`/images/story/${f}.webp`} alt={locale === "ar" ? ar : en} sizes="(min-width: 900px) 33vw, 100vw" />
                <figcaption>{locale === "ar" ? ar : en}</figcaption>
              </figure>
            ))}
          </div>
          <p className="note">{t.teamPhotosCredit}</p>
          <p className="center">
            <Link className="btn" href={L("/enquiry")}>
              {t.contactTeam} <Arrow />
            </Link>
          </p>
        </div>
      </section>

      <EnquiryBand locale={locale} t={t} />
    </>
  );
}
