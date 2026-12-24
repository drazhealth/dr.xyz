"use client";

import { ArrowRight } from "lucide-react";
import { wa } from "@/lib/site";

type Opt = { value: string; label: string };
type Props = {
  ar: boolean;
  title: string;
  specLabel: string;
  destLabel: string;
  placeholder: string;
  submit: string;
  specs: Opt[];
  dests: Opt[];
};

/** Two-step enquiry in the hero: sends the choice straight to the Dr.xyz WhatsApp. */
export default function FinderForm({ ar, title, specLabel, destLabel, placeholder, submit, specs, dests }: Props) {
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const spec = specs.find((s) => s.value === f.get("care"))?.label;
    const dest = dests.find((d) => d.value === f.get("dest"))?.label;
    const lines = ar
      ? ["مرحباً Dr.xyz، أرغب بالاستفسار عن رحلة علاجية.", spec && `الاختصاص: ${spec}`, dest && `الوجهة: ${dest}`]
      : ["Hello Dr.xyz, I would like to enquire about medical travel.", spec && `Specialty: ${spec}`, dest && `Destination: ${dest}`];
    window.location.assign(wa(lines.filter(Boolean).join("\n")));
  };
  return (
    <form className="finder reveal" onSubmit={onSubmit}>
      <p className="finder__title">{title}</p>
      <label className="finder__field">
        <span>{specLabel}</span>
        <select name="care" defaultValue="">
          <option value="">{placeholder}</option>
          {specs.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </label>
      <label className="finder__field">
        <span>{destLabel}</span>
        <select name="dest" defaultValue={dests[0]?.value}>
          {dests.map((d) => (
            <option key={d.value} value={d.value}>
              {d.label}
            </option>
          ))}
        </select>
      </label>
      <button className="xbtn finder__go" type="submit">
        {submit}
        <ArrowRight className="flip" size={18} strokeWidth={2} aria-hidden="true" />
      </button>
    </form>
  );
}
