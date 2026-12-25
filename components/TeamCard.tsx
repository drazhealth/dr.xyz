import { portrait, portraitStyle, type Person } from "@/lib/content";
import { tr, type Locale, type UI } from "@/lib/i18n";
import { Flag, flagFor } from "@/components/Flag";

/** Team member card: photo panel beside the full profile (used on the home and team pages). */
export function TeamCard({ p, locale, t, i }: { p: Person; locale: Locale; t: UI; i: number }) {
  const ph = portrait(p.photo);
  const fc = flagFor(p.location ? tr(p.location, "en") : undefined);
  return (
    <article className="tcard reveal" style={{ ["--d" as string]: i % 3 }}>
      <div className="tcard__photo">
        <img src={ph.src} width={ph.width} height={ph.height} alt={tr(p.name, locale)} loading="lazy" style={portraitStyle(p.photo)} />
      </div>
      <div className="tcard__copy">
        <span className="tcard__loc">{fc && <Flag code={fc} />}{tr(p.location ?? p.focus, locale)}</span>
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
