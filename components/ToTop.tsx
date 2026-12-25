"use client";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/** Round "back to top" button above the WhatsApp button; appears once the visitor has scrolled down. */
export default function ToTop({ label }: { label: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <button type="button" className={`totop${show ? " is-on" : ""}`} aria-label={label} tabIndex={show ? 0 : -1} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
      <ArrowUp size={22} strokeWidth={2.25} aria-hidden="true" />
    </button>
  );
}
