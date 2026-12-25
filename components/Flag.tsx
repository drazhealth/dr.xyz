/** Small inline country flags as SVG: emoji flags don't render on Windows. */

export type FlagCode = "TH" | "MY" | "DE" | "IQ";

function star(cx: number, cy: number, points: number, outer: number, inner: number) {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 ? inner : outer;
    const a = (Math.PI * i) / points - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(3)},${(cy + r * Math.sin(a)).toFixed(3)}`);
  }
  return pts.join(" ");
}

function Art({ code }: { code: FlagCode }) {
  switch (code) {
    case "TH":
      return (
        <>
          <rect width="9" height="6" fill="#A51931" />
          <rect y="1" width="9" height="4" fill="#F4F5F8" />
          <rect y="2" width="9" height="2" fill="#2D2A4A" />
        </>
      );
    case "DE":
      return (
        <>
          <rect width="9" height="2" fill="#000" />
          <rect y="2" width="9" height="2" fill="#DD0000" />
          <rect y="4" width="9" height="2" fill="#FFCE00" />
        </>
      );
    case "IQ":
      return (
        <>
          <rect width="9" height="2" fill="#CE1126" />
          <rect y="2" width="9" height="2" fill="#fff" />
          <rect y="4" width="9" height="2" fill="#000" />
          <text x="4.5" y="3.42" textAnchor="middle" fontSize="1.25" fontWeight="700" fill="#007A3D" direction="rtl">
            الله أكبر
          </text>
        </>
      );
    case "MY":
      return (
        <>
          <rect width="9" height="6" fill="#fff" />
          {Array.from({ length: 7 }, (_, i) => (
            <rect key={i} y={(i * 6) / 7} width="9" height={3 / 7} fill="#CC0001" />
          ))}
          <rect width="4.5" height={24 / 7} fill="#010066" />
          <circle cx="1.55" cy={12 / 7} r="1.15" fill="#FFCC00" />
          <circle cx="1.85" cy={12 / 7} r="0.98" fill="#010066" />
          <polygon points={star(3.15, 12 / 7, 14, 0.95, 0.42)} fill="#FFCC00" />
        </>
      );
  }
}

export function Flag({ code, title }: { code: FlagCode; title?: string }) {
  return (
    <svg className="flag" viewBox="0 0 9 6" role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true} focusable="false">
      <Art code={code} />
    </svg>
  );
}

/** Pick a flag from an English place label such as "Malaysia · Kuala Lumpur". */
export function flagFor(label?: string): FlagCode | null {
  if (!label) return null;
  const s = label.toLowerCase();
  if (s.includes("thailand") || s.includes("bangkok")) return "TH";
  if (s.includes("malaysia")) return "MY";
  if (s.includes("germany")) return "DE";
  if (s.includes("iraq")) return "IQ";
  return null;
}

export const isFlag = (k: string): k is FlagCode => k === "TH" || k === "MY" || k === "DE" || k === "IQ";
