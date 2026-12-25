"use client";
import { useEffect, useRef, useState } from "react";

/** Counts a figure like "260+" or "≈10,000" up from zero when it scrolls into view. */
export default function CountUp({ value, ms = 1600 }: { value: string; ms?: number }) {
  const m = value.match(/^(\D*)([\d,]+)(\D*)$/);
  const target = m ? parseInt(m[2].replace(/,/g, ""), 10) : 0;
  const [n, setN] = useState<number | null>(null);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!m || !el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / ms);
        setN(Math.round(target * (1 - Math.pow(1 - k, 3))));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [target, ms]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!m) return <span>{value}</span>;
  return (
    <span ref={ref}>
      {n === null ? value : `${m[1]}${n.toLocaleString("en-US")}${m[3]}`}
    </span>
  );
}
