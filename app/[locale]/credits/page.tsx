import { PageHero } from "@/components/ui";
import { pageOf, titleOf } from "@/lib/page";

type P = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: P) => titleOf(params, (t) => t.credits);

const CREDITS: [string, string, string, string, string?][] = [
  ["Bangkok skyline September 2022", "https://commons.wikimedia.org/wiki/File:Bangkok_skyline_September_2022.jpg", "Bigcitydata", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"],
  ["Bangkok, Thailand, Benjakitti Park", "https://commons.wikimedia.org/wiki/File:Bangkok,_Thailand,_Benjakitti_Park,_2024.jpg", "OPK-Photography", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"],
  ["Thailand Bangkok Bumrungrad International Hospital Campus.jpg", "https://commons.wikimedia.org/wiki/File:Thailand_Bangkok_Bumrungrad_International_Hospital_Campus.jpg", "Teesal", "Public domain"],
  ["Düsseldorf (DE), Skyline von Oberkasseler Brücke -- 2023 -- 0059.jpg", "https://commons.wikimedia.org/wiki/File:D%C3%BCsseldorf_(DE)%2C_Skyline_von_Oberkasseler_Br%C3%BCcke_--_2023_--_0059.jpg", "Anil Öztas", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"],
  ["Bangkok, Thailand, Chao Praya, 2024.jpg", "https://commons.wikimedia.org/wiki/File:Bangkok%2C_Thailand%2C_Chao_Praya%2C_2024.jpg", "OPK-Photography", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"],
  ["Thailand Bangkok Bumrungrad International Hospital interior entrance-building.jpg", "https://commons.wikimedia.org/wiki/File:Thailand_Bangkok_Bumrungrad_International_Hospital_interior_entrance-building.jpg", "Pinaew", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/"],
  ["Bangkok international hospital.jpg", "https://commons.wikimedia.org/wiki/File:Bangkok_international_hospital.jpg", "BDMS", "Public domain"],
  ["Bangkok cityscape under dark sky.jpg", "https://commons.wikimedia.org/wiki/File:Bangkok_cityscape_under_dark_sky.jpg", "Jakob Owens", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/"],
  ["Kuala Lumpur, Malaysia, View of KLCC.jpg", "https://commons.wikimedia.org/wiki/File:Kuala_Lumpur,_Malaysia,_View_of_KLCC.jpg", "Vyacheslav Argenberg", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"],
  ["Bangkok skytrain sunset.jpg", "https://commons.wikimedia.org/wiki/File:Bangkok_skytrain_sunset.jpg", "Diliff", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/"],
  ["Bangkok at night 01 (MK).jpg", "https://commons.wikimedia.org/wiki/File:Bangkok_at_night_01_(MK).jpg", "Mathias Krumbholz", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/"],
  ["PetronastowersKLCBD.jpg", "https://commons.wikimedia.org/wiki/File:PetronastowersKLCBD.jpg", "Mfrk", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/"],
];

export default async function Credits({ params }: P) {
  const { t, L } = await pageOf(params);
  return (
    <>
      <PageHero crumbs={[{ href: L(""), label: t.home }, { label: t.credits }]} title={t.credits} lead={t.teamPhotosCredit} />
      <section className="section wrap">
        <ul className="credits" lang="en" dir="ltr">
          {CREDITS.map(([name, url, author, lic, licUrl]) => (
            <li key={url}>
              <a href={url} target="_blank" rel="noopener">{name}</a> — {author} · {licUrl ? <a href={licUrl} target="_blank" rel="noopener">{lic}</a> : lic} · {t.responsive}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
