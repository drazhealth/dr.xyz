"use client";

import { ArrowRight } from "lucide-react";

type Opt = { value: string; label: string };
type Props = {
  action: string;
  title: string;
  specLabel: string;
  destLabel: string;
  placeholder: string;
  submit: string;
  specs: Opt[];
  dests: Opt[];
};

/** Two-step start in the hero: opens the enquiry form with the choices already filled in. */
export default function FinderForm({ action, title, specLabel, destLabel, placeholder, submit, specs, dests }: Props) {
  return (
    <form className="finder reveal" action={action} method="get">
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
