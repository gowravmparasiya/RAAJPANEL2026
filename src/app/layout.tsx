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
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${cinzel.variable} ${notoSerif.variable} ${jost.variable} scroll-smooth`}
    >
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
