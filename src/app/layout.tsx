import type { Metadata } from "next";
import { Bebas_Neue, Montserrat } from "next/font/google";
import Navbar from "@/components/global/Navbar";
import Footer from "@/components/global/Footer";
import AudioEngine from "@/components/global/AudioEngine";
import FloatingCTA from "@/components/global/FloatingCTA";
import FloatingNotes from "@/components/global/FloatingNotes";
import StructuredData from "@/components/global/StructuredData";
import { absoluteUrl, siteConfig } from "@/lib/site";

import "./globals.css";

const bebasNeue = Bebas_Neue({ 
  weight: "400", 
  subsets: ["latin"], 
  variable: "--font-head",
  display: "swap",
});

const montserrat = Montserrat({ 
  subsets: ["latin"], 
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Middle Class Musicians | Music Recording Studio in Delhi",
    template: "%s | Middle Class Musicians",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: { canonical: "/" },
  keywords: [
    "music recording studio in Delhi",
    "music studio in Uttam Nagar",
    "vocal recording studio Delhi",
    "mixing and mastering Delhi",
    "beat production Delhi",
    "music production courses Delhi",
    "recording studio Uttam Nagar",
    "vocal recording studio Uttam Nagar",
    "music studio near me",
    "recording studio West Delhi",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [{ url: siteConfig.logo, width: 512, height: 512, alt: "Middle Class Musicians logo" }],
    title: "Middle Class Musicians | Music Recording Studio in Delhi",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary",
    images: [siteConfig.logo],
    title: "Middle Class Musicians | Music Recording Studio in Delhi",
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "music",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const studioId = absoluteUrl("/#studio");
  const websiteId = absoluteUrl("/#website");
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": studioId,
      name: siteConfig.name,
      url: siteConfig.url,
      description: siteConfig.description,
      telephone: siteConfig.phoneE164,
      logo: siteConfig.logo,
      image: siteConfig.logo,
      priceRange: "₹₹",
      hasMap: siteConfig.maps,
      knowsAbout: [
        "Vocal recording",
        "Music recording",
        "Music production",
        "Mixing and mastering",
        "Custom beat production",
        "Songwriting",
        "Music production education",
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.address.streetAddress,
        addressLocality: "New Delhi",
        addressRegion: "Delhi",
        postalCode: siteConfig.address.postalCode,
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "City", name: "New Delhi" },
        { "@type": "AdministrativeArea", name: "West Delhi" },
        { "@type": "Place", name: "Uttam Nagar, New Delhi" },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: siteConfig.phoneE164,
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
      sameAs: [siteConfig.instagram, siteConfig.googleReviews, siteConfig.maps],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Recording, production and learning services",
        itemListElement: [
          ["Vocal recording", "/services"],
          ["Music production", "/services"],
          ["Mixing and mastering", "/services"],
          ["Custom beat production", "/services"],
          ["Songwriting support", "/services"],
          ["Music production courses", "/courses"],
        ].map(([name, path]) => ({
          "@type": "OfferCatalog",
          name,
          url: absoluteUrl(path),
          itemListElement: [{
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name,
              provider: { "@id": studioId },
              areaServed: "New Delhi",
            },
          }],
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": websiteId,
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.description,
      inLanguage: "en-IN",
      publisher: { "@id": studioId },
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": absoluteUrl("/#organization"),
      name: siteConfig.name,
      url: siteConfig.url,
      logo: siteConfig.logo,
      sameAs: [siteConfig.instagram, siteConfig.googleReviews, siteConfig.maps],
    },
  ];

  return (
    <html lang="en" className="scroll-smooth bg-[#07070a]">
      <body className={`${bebasNeue.variable} ${montserrat.variable} font-body bg-bgPrimary text-textPrimary antialiased selection:bg-[#d4a857] selection:text-black min-h-screen flex flex-col`}>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <StructuredData data={structuredData} />
        <AudioEngine />
        <FloatingNotes />
        <Navbar />
        <main id="main-content" className="flex-grow relative z-10" tabIndex={-1}>
          {children}
        </main>
        <FloatingCTA />
        <Footer />
      </body>
    </html>
  );
}
