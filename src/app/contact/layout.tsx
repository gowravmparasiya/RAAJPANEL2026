import type { Metadata } from "next";
import { SITE_URL, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact No. 1 Plywood Distributors & Dealership Enquiries",
  description:
    "Contact RAAJPANEL (Raaj Wood Products India), India's No. 1 plywood distributors, for wholesale plywood orders, architectural BOQ specifications, samples, and dealership opportunities across Karnataka and South India.",
  path: "/contact",
  keywords: [
    "number 1 plywood distributors contact",
    "RAAJPANEL contact number",
    "plywood dealership enquiry India",
    "wholesale plywood distributor Bangalore",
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
