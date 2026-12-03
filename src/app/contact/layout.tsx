import type { Metadata } from "next";
import { SITE_URL, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Dealership Enquiries",
  description:
    "Contact RAAJPANEL (Raaj Wood Products India) for wholesale plywood orders, architectural BOQ specifications, samples, and dealership opportunities across Karnataka and South India.",
  path: "/contact",
  keywords: [
    "RAAJPANEL contact number",
    "plywood dealership enquiry India",
    "wholesale plywood supplier Bangalore",
    "Raaj Wood Products contact",
  ],
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact RAAJPANEL",
    "url": `${SITE_URL}/contact`,
    "mainEntity": { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      {children}
    </>
  );
}
