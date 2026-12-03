import type { Metadata } from "next";
import { SITE_URL, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "The Journal — Plywood, Blockboard & Interior Design Blog",
  description:
    "Technical guides and perspectives for interior designers, architects, builders, dealers, and homeowners on calibrated plywood, zero-gap blockboards, E1 resin, BWP grades, and CNC fabrication.",
  path: "/blog",
  keywords: [
    "plywood buying guide India",
    "blockboard vs plywood",
    "how to check plywood quality",
    "E1 resin plywood guide",
    "modular kitchen plywood guide",
    "CNC calibrated plywood blog",
  ],
  image: "/blog/featured.png",
});

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "RAAJPANEL Journal",
    "description":
      "Perspectives and technical guides on calibrated plywood, 100% zero-gap blockboards, interior woodwork, and wood manufacturing.",
    "url": `${SITE_URL}/blog`,
    "publisher": { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />
      {children}
    </>
  );
}
