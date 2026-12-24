"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * On every page change: starts the new page at the top (unless the URL has a #section),
 * then adds `.is-in` to `.reveal` / `.reveal-img` elements as they enter the viewport.
 */
export default function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.classList.add("js");
    if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal:not(.is-in), .reveal-img:not(.is-in)"));
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          // also reveal anything the visitor scrolled past quickly
          if (e.isIntersecting || e.boundingClientRect.top < 0) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    // safety net: whatever is on screen or above it after the page settles is shown
    const settle = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>(".reveal:not(.is-in), .reveal-img:not(.is-in)").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-in");
      });
    }, 900);
    // re-scan for elements rendered later (e.g. filtered product grids)
    const mo = new MutationObserver(() => {
      document
        .querySelectorAll<HTMLElement>(".reveal:not(.is-in), .reveal-img:not(.is-in)")
        .forEach((el) => io.observe(el));
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.clearTimeout(settle);
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);
  return null;
}
