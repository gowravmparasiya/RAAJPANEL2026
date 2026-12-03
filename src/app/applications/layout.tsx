import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Plywood & Blockboard Applications for Interiors and Architecture",
  description:
    "Discover where RAAJPANEL calibrated plywood and zero-gap blockboards excel: modular kitchens, wardrobes, luxury homes, hospitality, corporate offices, retail, healthcare, and education.",
  path: "/applications",
  keywords: [
    "plywood for modular kitchens",
    "blockboard for wardrobe shutters",
    "commercial office woodwork plywood",
    "hospitality hotel joinery panels",
    "architectural interior plywood",
    "waterproof plywood for bathroom vanity",
    "plywood for luxury villas",
    "retail display fixture plywood",
    "healthcare hygienic cabinetry plywood",
  ],
  image: "/app-backgrounds/hero-luxury-homes.jpg",
});

export default function ApplicationsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
