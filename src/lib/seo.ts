import type { Metadata } from "next";

export const SITE_URL = "https://raajpanel.com";
export const BRAND_NAME = "RAAJPANEL";
export const COMPANY_NAME = "Raaj Wood Products (India)";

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
  "plywood manufacturer in Karnataka",
  "plywood manufacturer Bangalore",
  "plywood dealers South India",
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
