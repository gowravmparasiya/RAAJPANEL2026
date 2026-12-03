import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Why RAAJPANEL — 4-Times Pressed, Zero-Gap & E1 Resin Engineering",
  description:
    "20+ years of wood engineering excellence, 50+ cities served, 100M+ sq. ft. supplied, and a 20-year warranty on India's 1st 100% Zero-Gap Calibrated Pinewood Blockboard.",
  path: "/why-raajpanel",
  keywords: [
    "why choose RAAJPANEL",
    "20 year warranty blockboard",
    "E1 resin calibrated plywood",
    "zero gap technology blockboard",
    "4 times pressed plywood India",
    "±0.10mm calibration tolerance",
    "ISI certified plywood manufacturer",
    "dimensionally stable plywood India",
  ],
  image: "/manufacturing-facility.jpg",
});

export default function WhyRaajpanelLayout({ children }: { children: React.ReactNode }) {
  return children;
}
