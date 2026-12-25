import Link from "next/link";
import { WaIcon } from "@/components/Icon";
import Logo from "@/components/Logo";
import Signature from "@/components/Signature";
import type { Locale, UI } from "@/lib/i18n";
import { site, wa } from "@/lib/site";

export default function Footer({ locale, t }: { locale: Locale; t: UI }) {
  const L = (p: string) => `/${locale}${p}`;
  return (
    <footer className="footer">
      <Signature id="ftr-ghost" className="footer__sign" />
      <div className="footer__in">
        <div className="footer__brand">
          <Logo id="ftr" white write={false} />
          <p>{t.footerAbout}</p>
        </div>
        <div>
          <h2>{t.fServices}</h2>
          <ul>
            <li><Link href={L("/hospitals")}>{t.navHospitals}</Link></li>
            <li><Link href={L("/specialties")}>{t.navSpecialties}</Link></li>
            <li><Link href={L("/aesthetics")}>{t.navAesthetics}</Link></li>
            <li><Link href={L("/wellness")}>{t.navWellness}</Link></li>
            <li><Link href={L("/destinations")}>{t.chooseDest}</Link></li>
          </ul>
        </div>
        <div>
          <h2>Dr.xyz</h2>
          <ul>
            <li><Link href={L("/plan")}>{t.navPlan}</Link></li>
            <li><Link href={L("/team")}>{t.navTeam}</Link></li>
            <li><Link href={L("/partners")}>{t.partnerships}</Link></li>
            <li><Link href={L("/enquiry")}>{t.requestConsult}</Link></li>
            <li><Link href={L("/credits")}>{t.credits}</Link></li>
          </ul>
        </div>
        <div>
          <h2>{t.contactUs}</h2>
          <ul>
            <li><a href={site.phoneHref} dir="ltr">{site.phone}</a></li>
            <li><a href={wa()} target="_blank" rel="noopener" className="wa-link"><WaIcon size={18} /> WhatsApp</a></li>
          </ul>
        </div>
      </div>
      <div className="footer__base">
        <p>{t.footerDisclaimer}</p>
        <p>© 2026 Dr.xyz Global Healthcare</p>
      </div>
    </footer>
  );
}
