import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Downloads — Product Catalogue & Technical Specifications",
  description:
    "Download the official RAAJPANEL Product Catalogue PDF with complete specifications for Classic MR, Classic BWP, GOLDCLASS BWP Plywood, and 100% Zero-Gap Calibrated Blockboards.",
  path: "/downloads",
  keywords: [
    "RAAJPANEL catalogue PDF",
    "plywood specification sheet download",
    "blockboard technical datasheet",
  ],
});

export default function DownloadsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
