import type { Metadata } from "next";

export const SITE_URL = "https://raajpanel.com";
export const BRAND_NAME = "RAAJPANEL";
export const COMPANY_NAME = "Raaj Wood Products (India)";

export interface FAQItem {
  q: string;
  a: string;
}

export const HOME_FAQS: FAQItem[] = [
  {
    q: "Who is RAAJPANEL and why is it known as The King of Ply?",
    a: "RAAJPANEL (The King of Ply) is the flagship brand of Raaj Wood Products (India), recognized among India's No. 1 plywood distributors and manufacturers of 100% Zero-Gap Calibrated Pinewood Blockboards and 4-times pressed Calibrated Plywood with E1 low-emission resin.",
  },
  {
    q: "What is the difference between MR and BWP calibrated plywood?",
    a: "MR (Moisture Resistant) calibrated plywood is built for dry indoor furniture such as bedroom wardrobes, study units, and partitions. BWP (Boiling Water Proof, IS:710) calibrated plywood passes 72-hour boiling water testing for modular kitchens, bathroom vanities, and high-humidity spaces.",
  },
  {
    q: "What does 100% Zero-Gap Calibrated Blockboard mean?",
    a: "100% Zero-Gap Calibrated Blockboard uses precision-sized imported pinewood battens assembled on an automated frame with no internal air gaps, pressed 4 times with Gurjan face veneers and calibrated to ±0.10mm tolerance under IS 1659:2004.",
  },
  {
    q: "Why does E1-grade low-emission resin matter for home interiors?",
    a: "E1-grade resin limits formaldehyde emissions to strict low-emission thresholds, keeping indoor air safer in enclosed bedrooms, kitchens, and offices without sacrificing bonding strength or termite resistance.",
  },
  {
    q: "What sizes, thicknesses, and warranty does RAAJPANEL offer?",
    a: "RAAJPANEL supplies 18mm MR and 19mm BWP calibrated plywood in 8x4 and 7x4 ft sizes, and 19mm GOLDCLASS Zero-Gap Blockboards in 7x4, 8x4, and full-height 10x4 ft sheets backed by a 20-year warranty.",
  },
  {
    q: "Where does RAAJPANEL supply plywood and blockboards?",
    a: "RAAJPANEL distributes across Bangalore, Karnataka, South India, and 50+ cities across India through an established network of authorized dealers, builders, architects, and modular furniture manufacturers.",
  },
];

export const CORE_SEO_KEYWORDS = [
  "RAAJPANEL",
  "RAAJPANEL The King of Ply",
  "The King of Ply",
  "number 1 plywood distributors",
  "No. 1 plywood distributors in India",
  "No. 1 plywood distributors in Karnataka",
  "No. 1 plywood distributor Bangalore",
  "top plywood distributors South India",
  "wholesale plywood distributors India",
  "Raaj Wood Products India",
  "calibrated plywood",
  "100% zero-gap calibrated blockboard",
  "zero gap blockboard",
  "BWP grade calibrated plywood",
  "MR grade calibrated plywood",
  "boiling water proof plywood",
  "moisture resistant plywood",
  "GOLDCLASS BWP plywood",
  "GOLDCLASS Zero-Gap Blockboard",
  "10x4 blockboard",
  "imported pinewood blockboard",
  "E1 grade resin plywood",
  "low emission plywood",
  "IS 710 marine plywood",
  "IS 1659:2004 blockboard",
  "termite and borer resistant plywood",
  "Gurjan face veneer plywood",
  "Eucalyptus core plywood",
  "plywood for modular kitchens",
  "plywood for wardrobes",
  "waterproof plywood for bathroom cabinets",
  "best blockboard for wardrobe doors",
  "plywood for false ceiling and partitions",
  "plywood for luxury villas",
  "best plywood brand in India",
  "top plywood brand in Karnataka",
  "plywood manufacturer in Karnataka",
  "plywood manufacturer Bangalore",
  "plywood dealers South India",
  "plywood distributor Karnataka",
  "wholesale plywood suppliers",
  "bulk plywood supplier for builders",
  "zero gap pinewood blockboard",
  "72 hours boiling water proof plywood",
  "4 times hot pressed plywood",
  "high screw holding capacity plywood",
  "warp resistant blockboard",
  "dimensionally stable calibrated plywood",
  "CNC ready calibrated plywood",
  "double calibrated plywood",
  "18mm calibrated plywood",
  "19mm zero gap blockboard",
  "16mm plywood",
  "10x4 full height blockboard",
  "8x4 plywood sheet",
  "eco friendly calibrated plywood",
  "20 year warranty blockboard",
  "ISI certified plywood and blockboard",
];

export function parseArticleDateIso(dateStr: string): string {
  const parsed = Date.parse(dateStr);
  if (!Number.isNaN(parsed)) {
    return new Date(parsed).toISOString();
  }
  return "2026-08-12T00:00:00.000Z";
}

interface BuildMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  image = "/hero-board-highres.jpg",
  type = "website",
  publishedTime,
}: BuildMetadataInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath === "/" ? "" : normalizedPath}`;
  const imageUrl = image.startsWith("http") ? image : `${SITE_URL}${image}`;
  const mergedKeywords = Array.from(new Set([...keywords, ...CORE_SEO_KEYWORDS]));

  return {
    title,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: BRAND_NAME,
      locale: "en_IN",
      type,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      images: [
        {
          url: imageUrl,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
