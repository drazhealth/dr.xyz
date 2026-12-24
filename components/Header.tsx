"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type NavLink = { href: string; label: string };
type Labels = { menu: string; close: string; switchTo: string; switchLabel: string; cta: string; mainNav: string; topbar: string; phone: string; phoneHref: string };

export default function Header({ locale, links, ctaHref, l }: { locale: string; links: NavLink[]; ctaHref: string; l: Labels }) {
  const path = usePathname() || `/${locale}`;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const other = locale === "ar" ? "en" : "ar";
  const otherHref = path.replace(new RegExp(`^/${locale}(?=/|$)`), `/${other}`) || `/${other}`;
  const isCurrent = (h: string) => path === h || path.startsWith(`${h}/`);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", open);
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open]);

  return (
    <>
      <div className="topbar">
        <div className="topbar__in">
          <p>{l.topbar}</p>
          <a href={l.phoneHref} dir="ltr">
            {l.phone}
          </a>
        </div>
      </div>
      <header className={`header${scrolled ? " is-scrolled" : ""}`}>
        <div className="header__in">
          <Link href={`/${locale}`} className="header__logo" aria-label="Dr.xyz Global Healthcare">
            <img src="/brand/logo.png" alt="Dr.xyz Global Healthcare" width={974} height={366} />
          </Link>
          <nav className="nav" aria-label={l.mainNav}>
            {links.map((x) => (
              <Link key={x.href} href={x.href} aria-current={isCurrent(x.href) ? "page" : undefined}>
                {x.label}
              </Link>
            ))}
          </nav>
          <div className="header__tools">
            <Link href={otherHref} className="lang" hrefLang={other} lang={other} aria-label={l.switchLabel}>
              {l.switchTo}
            </Link>
            <Link href={ctaHref} className="btn btn--sm header__cta">
              {l.cta}
            </Link>
            <button type="button" className="burger" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="menu">
              <span className="sr">{l.menu}</span>
              <i />
              <i />
            </button>
          </div>
        </div>
      </header>

      <div id="menu" className={`menu${open ? " is-open" : ""}`} aria-hidden={!open} inert={!open}>
        <div className="menu__top">
          <img src="/brand/logo-white.png" alt="" width={974} height={366} />
          <button type="button" className="menu__close" onClick={() => setOpen(false)}>
            <span className="sr">{l.close}</span>×
          </button>
        </div>
        <ul className="menu__list">
          {links.map((x, i) => (
            <li key={x.href} style={{ ["--i" as string]: i }}>
              <Link href={x.href} aria-current={isCurrent(x.href) ? "page" : undefined}>
                {x.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="menu__foot">
          <Link href={ctaHref} className="btn btn--light">
            {l.cta}
          </Link>
          <a href={l.phoneHref} dir="ltr">
            {l.phone}
          </a>
        </div>
      </div>
    </>
  );
}
