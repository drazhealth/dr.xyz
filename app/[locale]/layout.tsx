import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../site.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ToTop from "@/components/ToTop";
import { dmSans, plexArabic } from "@/lib/fonts";
import { dirOf, isLocale, locales, uiOf } from "@/lib/i18n";
import { site } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export const viewport: Viewport = { themeColor: "#18356b", width: "device-width", initialScale: 1 };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = uiOf(locale);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta, template: "%s · Dr.xyz Global Healthcare" },
    description: t.heroLead,
    alternates: { canonical: `/${locale}`, languages: { ar: "/ar", en: "/en", "x-default": "/ar" } },
    openGraph: { type: "website", siteName: "Dr.xyz Global Healthcare", locale, images: [{ url: "/images/og.jpg?v=2", width: 1200, height: 630 }] },
    icons: { icon: "/icon.png", apple: "/icon.png" },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = uiOf(locale);
  const L = (p: string) => `/${locale}${p}`;
  const links = [
    { href: L("/hospitals"), label: t.navHospitals },
    { href: L("/specialties"), label: t.navSpecialties },
    { href: L("/aesthetics"), label: t.navAesthetics },
    { href: L("/wellness"), label: t.navWellness },
    { href: L("/plan"), label: t.navPlan },
    { href: L("/team"), label: t.navTeam },
  ];
  return (
    <html lang={locale} dir={dirOf(locale)} className={`${dmSans.variable} ${plexArabic.variable}`}>
      <body suppressHydrationWarning>
        <a href="#main" className="skip-link">{t.skip}</a>
        <Header
          locale={locale}
          links={links}
          ctaHref={L("/enquiry")}
          l={{
            menu: t.menu,
            close: locale === "ar" ? "إغلاق" : "Close",
            switchTo: locale === "ar" ? "EN" : "العربية",
            switchLabel: locale === "ar" ? "English version" : "النسخة العربية",
            cta: t.startEnquiry,
            mainNav: t.mainNav,
            topbar: t.topbar,
            phone: site.phone,
            phoneHref: site.phoneHref,
          }}
        />
        <main id="main">{children}</main>
        <Footer locale={locale} t={t} />
        <div className="scrollbar" aria-hidden="true" />
        <ToTop label={locale === "ar" ? "العودة إلى الأعلى" : "Back to top"} />
        <WhatsAppFloat label={locale === "ar" ? "تواصل عبر واتساب" : "Chat on WhatsApp"} />
        <RevealObserver />
      </body>
    </html>
  );
}
