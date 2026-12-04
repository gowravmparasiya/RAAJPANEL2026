import type { Metadata } from "next";
import { Inter, Playfair_Display, Cinzel, Noto_Serif, Jost } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
});

const notoSerif = Noto_Serif({
  variable: "--font-noto-serif",
  subsets: ["latin"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
});

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingCTA } from "@/components/layout/FloatingCTA";
import { GlobalCTA } from "@/components/layout/GlobalCTA";
import { PageTransition } from "@/components/layout/PageTransition";
import { BRAND_NAME, COMPANY_NAME, CORE_SEO_KEYWORDS, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "RAAJPANEL | The King of Ply — No. 1 Plywood Distributors in India",
    template: "%s | RAAJPANEL — The King of Ply",
  },
  description:
    "RAAJPANEL (The King of Ply) by Raaj Wood Products (India) — India's No. 1 plywood distributors and manufacturer of 100% Zero-Gap Calibrated Pinewood Blockboards (up to 10x4 ft) and 4-times pressed MR & BWP Calibrated Plywood.",
  keywords: CORE_SEO_KEYWORDS,
  authors: [{ name: COMPANY_NAME, url: SITE_URL }],
  creator: COMPANY_NAME,
  publisher: BRAND_NAME,
  alternates: {
    canonical: SITE_URL,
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
  openGraph: {
    title: "RAAJPANEL | The King of Ply — No. 1 Plywood Distributors",
    description:
      "RAAJPANEL (The King of Ply) — India's No. 1 plywood distributors supplying 100% Zero-Gap Calibrated Pinewood Blockboard and 4-times pressed MR & BWP Calibrated Plywood nationwide.",
    url: SITE_URL,
    siteName: BRAND_NAME,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/hero-board-highres.jpg",
        alt: "RAAJPANEL Calibrated Plywood and Zero-Gap Blockboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RAAJPANEL | The King of Ply — No. 1 Plywood Distributors",
    description:
      "The King of Ply — India's No. 1 plywood distributors for 100% Zero-Gap Calibrated Pinewood Blockboard and BWP/MR Calibrated Plywood.",
    images: ["/hero-board-highres.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        "name": BRAND_NAME,
        "legalName": COMPANY_NAME,
        "slogan": "The King of Ply",
        "alternateName": ["RaajPanel", "The King of Ply", "Raaj Wood Products (India)"],
        "url": `${SITE_URL}/`,
        "logo": `${SITE_URL}/logo.png`,
        "email": "office@raajpanel.com",
        "description":
          "RAAJPANEL (The King of Ply) — India's No. 1 plywood distributors and manufacturer of 100% Zero-Gap Calibrated Pinewood Blockboards (IS 1659:2004) and 4-times pressed MR & BWP Calibrated Plywood (IS:710 / IS:303) with E1 low-emission resin.",
        "areaServed": [
          { "@type": "Country", "name": "India" },
          { "@type": "State", "name": "Karnataka" },
          { "@type": "City", "name": "Bangalore" }
        ],
        "knowsAbout": [
          "Number 1 Plywood Distributors",
          "Wholesale Plywood Distribution",
          "Calibrated Plywood",
          "Zero-Gap Calibrated Blockboard",
          "Boiling Water Proof (BWP) Plywood",
          "Moisture Resistant (MR) Plywood",
          "Imported Pinewood Blockboard",
          "E1 Low-Emission Resin",
          "IS 1659:2004 Blockboard Standard",
          "IS:710 Marine Plywood Standard",
          "Modular Kitchen Plywood",
          "Wardrobe Blockboard Shutters",
          "72-Hour Boiling Water Proof Testing",
          "4-Times Hot Pressed Calibration",
          "10x4 Full-Height Blockboard Sheets",
          "Termite and Borer Resistant Panels",
          "Gurjan Face Veneer and Eucalyptus Core",
          "CNC Routing and Modular Furniture Substrates"
        ],
        "sameAs": [
          "https://www.instagram.com/RAAJPANEL",
          "https://www.facebook.com/RAAJPANEL",
          "https://www.linkedin.com/company/RAAJPANEL/"
        ],
        "contactPoint": [
          {
            "@type": "ContactPoint",
            "telephone": "+91-9449-25-7878",
            "email": "office@raajpanel.com",
            "contactType": "sales",
            "areaServed": "IN",
            "availableLanguage": "English"
          },
          {
            "@type": "ContactPoint",
            "telephone": "+91-9008-29-8278",
            "email": "office@raajpanel.com",
            "contactType": "customer support",
            "areaServed": "IN",
            "availableLanguage": "English"
          },
          {
            "@type": "ContactPoint",
            "telephone": "+91-9898-02-7878",
            "email": "office@raajpanel.com",
            "contactType": "sales",
            "areaServed": "IN",
            "availableLanguage": "English"
          }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "RAAJPANEL Calibrated Plywood & Zero-Gap Blockboard Catalog",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Product",
                "name": "Classic Calibrated Plywood (MR Grade)",
                "url": `${SITE_URL}/products/classic-mr-grade-calibrated-plywood`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Product",
                "name": "Classic Calibrated Plywood (BWP Grade)",
                "url": `${SITE_URL}/products/classic-bwp-grade-calibrated-plywood`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Product",
                "name": "GOLDCLASS BWP Grade Calibrated Plywood",
                "url": `${SITE_URL}/products/goldclass-bwp-calibrated-plywood`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Product",
                "name": "GOLDCLASS Zero-Gap Calibrated Blockboard (BWP Grade)",
                "url": `${SITE_URL}/products/100-zero-gap-bwp-grade`
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Product",
                "name": "GOLDCLASS Zero-Gap Calibrated Blockboard (MR Grade)",
                "url": `${SITE_URL}/products/100-zero-gap-mr-grade`
              }
            }
          ]
        }
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        "url": `${SITE_URL}/`,
        "name": BRAND_NAME,
        "inLanguage": "en-IN",
        "publisher": {
          "@id": `${SITE_URL}/#organization`
        }
      },
      {
        "@type": "SiteNavigationElement",
        "name": "Products",
        "url": `${SITE_URL}/products`
      },
      {
        "@type": "SiteNavigationElement",
        "name": "Plywood",
        "url": `${SITE_URL}/products?category=plywood`
      },
      {
        "@type": "SiteNavigationElement",
        "name": "Blockboard",
        "url": `${SITE_URL}/products?category=blockboard`
      },
      {
        "@type": "SiteNavigationElement",
        "name": "About",
        "url": `${SITE_URL}/about`
      },
      {
        "@type": "SiteNavigationElement",
        "name": "Why RAAJPANEL",
        "url": `${SITE_URL}/why-raajpanel`
      },
      {
        "@type": "SiteNavigationElement",
        "name": "Applications",
        "url": `${SITE_URL}/applications`
      },
      {
        "@type": "SiteNavigationElement",
        "name": "Blog",
        "url": `${SITE_URL}/blog`
      },
      {
        "@type": "SiteNavigationElement",
        "name": "Contact Us",
        "url": `${SITE_URL}/contact`
      }
    ]
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${cinzel.variable} ${notoSerif.variable} ${jost.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans" suppressHydrationWarning>
        <Navbar />
        <main className="flex-grow flex flex-col">
          <PageTransition>
            {children}
          </PageTransition>
        </main>
        <GlobalCTA />
        <Footer />
        <FloatingCTA />
      </body>
    </html>
  );
}
