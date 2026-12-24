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
