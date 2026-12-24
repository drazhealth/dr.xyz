import { WaIcon } from "@/components/Icon";
import { site, wa } from "@/lib/site";

/** Floating WhatsApp button with the number, shown on every page. */
export default function WhatsAppFloat({ label }: { label: string }) {
  return (
    <a className="wafloat" href={wa()} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${site.phone}`}>
      <WaIcon size={34} />
    </a>
  );
}
