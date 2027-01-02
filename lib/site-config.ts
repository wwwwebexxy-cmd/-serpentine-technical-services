export const COMPANY_NAME = "SERPENTINE TECHNICAL SERVICES L.L.C";
export const COMPANY_NAME_AR = "سيربنتاين للخدمات الفنية ش.ذ.م.م";
export const SITE_URL = "https://www.serpentinetechnical.ae";
export const SITE_DESCRIPTION =
  "Serpentine Technical Services L.L.C. provides plumbing, drainage, high-pressure jetting, tank and building cleaning, and pool installation and maintenance in Dubai, Abu Dhabi and Sharjah.";
export const EMAIL = "info@serpentinetechnical.ae";
export const WHATSAPP_NUMBER = "971521112596";
export const WHATSAPP_URL = "https://wa.me/" + WHATSAPP_NUMBER;
export const MAP_EMBED_URL =
  "https://www.google.com/maps?q=Trade%20Centre%20First%2C%20Dubai&output=embed";
export const MAP_LINK =
  "https://www.google.com/maps/search/?api=1&query=Trade%20Centre%20First%2C%20Dubai";

export const PHONE_NUMBERS = [
  { display: "+971 52 111 2596", href: "tel:+971521112596" },
  { display: "+971 52 111 0129", href: "tel:+971521110129" },
  { display: "+971 52 111 2598", href: "tel:+971521112598" },
  { display: "+971 55 352 9458", href: "tel:+971553529458" },
  { display: "+971 55 330 1947", href: "tel:+971553301947" },
] as const;

export const ADDRESS =
  "Office 22-101A, Saeed Suhail Saeed Bin Dalawi Al Ketbi Property, Trade Centre First, Dubai";
export const PO_BOX = "430151";
export const SERVICE_AREAS = ["All Over UAE"] as const;

export function getServiceWhatsAppUrl(serviceName: string) {
  const message =
    "Hello Serpentine Technical Services, I want to enquire about " +
    serviceName +
    ".";

  return WHATSAPP_URL + "?text=" + encodeURIComponent(message);
}
