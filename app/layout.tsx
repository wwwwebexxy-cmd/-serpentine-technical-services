import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  SERVICE_AREAS,
  SITE_URL,
  WHATSAPP_URL,
} from "../lib/site-config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Serpentine Technical Services LLC | Drainage, Pool & Tank Cleaning in Dubai",
  description:
    "Licensed Dubai company for high pressure jetting, sewage and drainage, swimming pool maintenance, tank cleaning and building cleaning. Serving Dubai, Abu Dhabi and Sharjah.",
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
    description:
      "Licensed Dubai company for high pressure jetting, sewage and drainage, swimming pool maintenance, tank cleaning and building cleaning. Serving Dubai, Abu Dhabi and Sharjah.",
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
    description:
      "Licensed Dubai company for high pressure jetting, sewage and drainage, swimming pool maintenance, tank cleaning and building cleaning. Serving Dubai, Abu Dhabi and Sharjah.",
    images: ["/images/serpentine/serpentine-og.jpg"],
  },
  other: {
    "geo.region": "AE-DU",
    "geo.placename": "Dubai",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: COMPANY_NAME,
  alternateName: COMPANY_NAME_AR,
  url: SITE_URL,
  logo: SITE_URL + "/serpentine-logo.png",
  email: EMAIL,
  telephone: PHONE_NUMBERS[0].display,
  contactPoint: PHONE_NUMBERS.map((phone) => ({
    "@type": "ContactPoint",
    telephone: phone.display,
    contactType: "customer service",
  })),
  address: {
    "@type": "PostalAddress",
    streetAddress: ADDRESS,
    addressLocality: "Dubai",
    addressRegion: "Dubai",
    postalCode: PO_BOX,
    addressCountry: "AE",
  },
  areaServed: SERVICE_AREAS.map((name) => ({
    "@type": "City",
    name,
  })),
  sameAs: [WHATSAPP_URL],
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
