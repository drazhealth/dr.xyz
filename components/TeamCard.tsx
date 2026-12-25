import { portrait, type Person } from "@/lib/content";
import { tr, type Locale, type UI } from "@/lib/i18n";
import { Flag, flagFor } from "@/components/Flag";

/** Team member card: an uncropped 4:5 portrait beside the name and bio, with the journey role underneath. */
export function TeamCard({ p, locale, t, i }: { p: Person; locale: Locale; t: UI; i: number }) {
  const ph = portrait(p.photo);
  const fc = flagFor(p.location ? tr(p.location, "en") : undefined);
  return (
    <article className="tcard reveal" style={{ ["--d" as string]: i % 3 }}>
      <div className="tcard__photo">
        <img src={ph.src} width={ph.width} height={ph.height} alt={tr(p.name, locale)} loading="lazy" />
      </div>
      <div className="tcard__head">
        <span className="tcard__loc">
          {fc && <Flag code={fc} />}
          {tr(p.location ?? p.focus, locale)}
        </span>
        <h3>{tr(p.name, locale)}</h3>
        <p className="tcard__title">{tr(p.title, locale)}</p>
      </div>
      <p className="tcard__text">{tr(p.experience, locale)}</p>
      {p.role && (
        <div className="tcard__role">
          <b>{t.role}</b>
          <p>{tr(p.role, locale)}</p>
        </div>
      )}
    </article>
  );
}
