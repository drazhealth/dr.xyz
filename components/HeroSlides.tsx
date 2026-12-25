"use client";
import { useEffect, useState } from "react";
import { img } from "@/lib/content";

/** Full-bleed hero photos that crossfade with a slow zoom. Static first photo for reduced-motion visitors. */
export default function HeroSlides({ slides, every = 6500 }: { slides: { src: string; k: string }[]; every?: number }) {
  const [on, setOn] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || slides.length < 2) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setOn((n) => (n + 1) % slides.length);
    }, every);
    return () => window.clearInterval(id);
  }, [slides.length, every]);
  return (
    <div className="xhero__bg" aria-hidden="true">
      {slides.map((s, i) => {
        const p = img(s.src);
        return (
          <div key={s.src} className={`xslide xslide--${s.k}${i === on ? " is-on" : ""}`}>
            <img src={p.src} width={p.width} height={p.height} alt="" loading={i === 0 ? "eager" : "lazy"} decoding="async" fetchPriority={i === 0 ? "high" : "auto"} />
          </div>
        );
      })}
      <div className="xslide__bars">
        {slides.map((s, i) => (
          <i key={s.k} className={i === on ? "is-on" : i < on ? "is-done" : ""} style={{ ["--t" as string]: `${every}ms` }} />
        ))}
      </div>
    </div>
  );
}
