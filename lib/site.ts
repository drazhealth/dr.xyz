/** Contact details from the Dr.xyz patient website and the hospital partnership proposal. */
export const site = {
  name: "Dr.xyz Global Healthcare",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://drxyz.pages.dev",
  phone: "+66 62 259 4235",
  phoneHref: "tel:+66622594235",
  whatsapp: "66622594235",
  partnerEmail: "Xdonadam@gmail.com",
  partnerPhone: "+32 491 338 022",
  partnerPhoneHref: "tel:+32491338022",
};
export const wa = (text?: string) => `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
