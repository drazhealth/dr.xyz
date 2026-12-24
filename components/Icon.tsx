import { Baby, Bone, Brain, ClipboardCheck, Droplet, Droplets, Eye, HeartPulse, Leaf, Pill, Ribbon, Scale, ScanFace, Smile, Sparkles, Stethoscope, type LucideIcon } from "lucide-react";

/** One line icon per specialty (Lucide, ISC licence). */
const SPEC: Record<string, LucideIcon> = {
  bariatric: Scale,
  diabetes: Droplet,
  ivf: Baby,
  heart: HeartPulse,
  cancer: Ribbon,
  ortho: Bone,
  check: ClipboardCheck,
  wellness: Leaf,
  other: Stethoscope,
  neuro: Brain,
  urology: Droplets,
  derma: Sparkles,
  dental: Smile,
  eye: Eye,
  gi: Pill,
  aesthetic: ScanFace,
};

export function SpecIcon({ id, size = 22 }: { id: string; size?: number }) {
  const I = SPEC[id] ?? Stethoscope;
  return <I size={size} strokeWidth={1.75} aria-hidden="true" />;
}

/** The WhatsApp logo in WhatsApp green. */
export function WaIcon({ size = 20 }: { size?: number }) {
  return (
    <svg className="wa-ico" viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" fill="currentColor">
      <path d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A13 13 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3Zm0 23.8c-2.02 0-4-.54-5.72-1.57l-.41-.24-3.96 1.04 1.06-3.86-.27-.4A10.77 10.77 0 0 1 5.2 16c0-5.97 4.86-10.82 10.84-10.82 5.96 0 10.8 4.85 10.8 10.82 0 5.96-4.84 10.8-10.8 10.8Zm5.93-8.1c-.33-.16-1.93-.95-2.23-1.06-.3-.11-.52-.16-.73.16-.22.33-.84 1.06-1.03 1.28-.19.22-.38.24-.7.08-.33-.16-1.38-.51-2.62-1.62-.97-.86-1.62-1.93-1.81-2.26-.19-.33-.02-.5.14-.66.15-.15.33-.38.49-.57.16-.19.22-.33.33-.54.11-.22.05-.41-.03-.57-.08-.16-.73-1.77-1-2.42-.27-.64-.54-.55-.73-.56h-.63c-.22 0-.57.08-.87.41-.3.33-1.14 1.11-1.14 2.72 0 1.6 1.17 3.15 1.33 3.37.16.22 2.3 3.5 5.56 4.91.78.34 1.39.54 1.86.69.78.25 1.5.21 2.06.13.63-.09 1.93-.79 2.2-1.55.27-.76.27-1.42.19-1.55-.08-.14-.3-.22-.62-.38Z" />
    </svg>
  );
}
