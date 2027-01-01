import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";
import Preloader from "../components/Preloader";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import {
  ADDRESS,
  COMPANY_NAME,
  COMPANY_NAME_AR,
  EMAIL,
  PHONE_NUMBERS,
  PO_BOX,
  SITE_DESCRIPTION,
  SERVICE_AREAS,
  SITE_URL,
  WHATSAPP_URL,
} from "../lib/site-config";
import { galleryActivities, serviceActivities } from "../components/services-data";

const geistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title:
    "Serpentine Technical Services LLC | Drainage, Pool & Tank Cleaning in Dubai",
  description: SITE_DESCRIPTION,
  robots: {
    index: true,
    follow: true,
  },
  keywords: [
    "Serpentine Technical Services",
    "high pressure jetting Dubai",
    "sewage and drainage contracting Dubai",
    "swimming pool maintenance Dubai",
    "tank cleaning Dubai",
    "building cleaning Dubai",
  ],
  openGraph: {
    title:
      "Serpentine Technical Services LLC | Drainage, Pool & Tank Cleaning in Dubai",
    description: SITE_DESCRIPTION,
    siteName: COMPANY_NAME,
    url: SITE_URL,
    locale: "en_AE",
    type: "website",
    images: [
      {
        url: "/images/serpentine/serpentine-og.jpg",
        width: 1200,
        height: 630,
        alt: "Serpentine Technical Services logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Serpentine Technical Services LLC | Drainage, Pool & Tank Cleaning in Dubai",
    description: SITE_DESCRIPTION,
    images: ["/images/serpentine/serpentine-og.jpg"],
  },
  other: {
    "geo.region": "AE-DU",
    "geo.placename": "Dubai",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": SITE_URL + "/#business",
  name: COMPANY_NAME,
  legalName: COMPANY_NAME,
  alternateName: COMPANY_NAME_AR,
  url: SITE_URL,
  logo: SITE_URL + "/serpentine-logo.png",
  image: SITE_URL + "/images/serpentine/serpentine-og.jpg",
  description: SITE_DESCRIPTION,
  email: EMAIL,
  telephone: PHONE_NUMBERS[0].display,
  contactPoint: [
    ...PHONE_NUMBERS.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone.display,
      contactType: "customer service",
    })),
    {
      "@type": "ContactPoint",
      contactType: "customer service",
      url: WHATSAPP_URL,
    },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: ADDRESS,
    addressLocality: "Dubai",
    addressRegion: "Dubai",
    postOfficeBoxNumber: PO_BOX,
    addressCountry: "AE",
  },
  areaServed: SERVICE_AREAS.map((name) => ({
    "@type": "City",
    name,
  })),
  identifier: [
    {
      "@type": "PropertyValue",
      propertyID: "Dubai Department of Economy and Tourism License No.",
      value: "770937",
    },
    {
      "@type": "PropertyValue",
      propertyID: "Commercial Register No.",
      value: "2972804",
    },
    {
      "@type": "PropertyValue",
      propertyID: "DCCI No.",
      value: "280039",
    },
  ],
  hasOfferCatalog: [
    {
      "@type": "OfferCatalog",
      name: "Licensed Technical Activities",
      itemListElement: serviceActivities.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
        },
      })),
    },
    {
      "@type": "OfferCatalog",
      name: "Technical Services Gallery",
      itemListElement: galleryActivities.map((service, index) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name:
            index === 3
              ? "Air-Conditioning, Ventilation & Air Filtration Systems"
              : service.title,
        },
      })),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Preloader />
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        <ScrollToTop />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
