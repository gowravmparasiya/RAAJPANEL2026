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

export const metadata: Metadata = {
  title: "RAAJPANEL | The King of Ply",
  description: "Premium wood manufacturing brand offering calibrated plywood and zero-gap blockboards.",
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
        "@id": "https://www.raajpanel.com/#organization",
        "name": "RAAJPANEL",
        "url": "https://www.raajpanel.com/",
        "logo": "https://www.raajpanel.com/logo.png",
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+91-9449-25-7878",
          "contactType": "sales",
          "areaServed": "IN",
          "availableLanguage": "English"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://www.raajpanel.com/#website",
        "url": "https://www.raajpanel.com/",
        "name": "RAAJPANEL",
        "publisher": {
          "@id": "https://www.raajpanel.com/#organization"
        }
      },
      {
        "@type": "SiteNavigationElement",
        "name": "Products",
        "url": "https://www.raajpanel.com/products"
      },
      {
        "@type": "SiteNavigationElement",
        "name": "Plywood",
        "url": "https://www.raajpanel.com/products?category=plywood"
      },
      {
        "@type": "SiteNavigationElement",
        "name": "Blockboard",
        "url": "https://www.raajpanel.com/products?category=blockboard"
      },
      {
        "@type": "SiteNavigationElement",
        "name": "About",
        "url": "https://www.raajpanel.com/about"
      },
      {
        "@type": "SiteNavigationElement",
        "name": "Why RAAJPANEL",
        "url": "https://www.raajpanel.com/why-raajpanel"
      },
      {
        "@type": "SiteNavigationElement",
        "name": "Applications",
        "url": "https://www.raajpanel.com/applications"
      },
      {
        "@type": "SiteNavigationElement",
        "name": "Blog",
        "url": "https://www.raajpanel.com/blog"
      },
      {
        "@type": "SiteNavigationElement",
        "name": "Contact Us",
        "url": "https://www.raajpanel.com/contact"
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
