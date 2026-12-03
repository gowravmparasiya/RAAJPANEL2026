import type { Metadata } from "next";
import { SITE_URL, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Calibrated Plywood & Zero-Gap Blockboard Products",
  description:
    "Browse RAAJPANEL Classic MR & BWP Calibrated Plywood (18mm/19mm) and GOLDCLASS 100% Zero-Gap Calibrated Pinewood Blockboards (up to 10x4 ft, IS 1659:2004, 20-year warranty).",
  path: "/products",
  keywords: [
    "calibrated plywood price India",
    "zero gap blockboard 19mm",
    "10x4 pinewood blockboard",
    "GOLDCLASS BWP plywood",
    "Classic MR calibrated plywood",
    "IS 1659:2004 blockboard",
    "18mm calibrated plywood",
    "72 hours boiling waterproof plywood",
    "high screw holding plywood",
    "warp resistant pinewood blockboard",
  ],
  image: "/products/goldclass-blockboard-bwp.png",
});

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What Makes RAAJPANEL Plywood 'Calibrated'?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our plywood undergoes a rigorous four-time pressing process and sanding in modern calibrators to ensure uniform thickness across the entire panel."
        }
      },
      {
        "@type": "Question",
        "name": "What Does 'Zero-Gap' Blockboard Mean?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It means the pine wood core battens are assembled seamlessly without any internal gaps, ensuring structural integrity and preventing warping."
        }
      },
      {
        "@type": "Question",
        "name": "Is the Product Termite and Borer Resistant?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, all our products are treated with specialized chemicals to ensure lifelong resistance against termites and borers."
        }
      },
      {
        "@type": "Question",
        "name": "What Sizes and Thicknesses Are Available?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We offer standard sizes like 2440 x 1220 mm (8x4) and thicknesses ranging from 6mm to 19mm depending on the product line."
        }
      },
      {
        "@type": "Question",
        "name": "How Do I Become a Dealer?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can become a dealer by contacting our sales team through the Contact page. Our specialists will get back to you within 24 hours."
        }
      }
    ],
    "url": `${SITE_URL}/products`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {children}
    </>
  );
}
