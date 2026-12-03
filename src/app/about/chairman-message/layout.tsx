import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Chairman's Message",
  description:
    "Read the Chairman's Message from Raaj Wood Products (India) on manufacturing integrity, dealer partnerships, and RAAJPANEL's vision for engineered wood in India.",
  path: "/about/chairman-message",
  keywords: ["RAAJPANEL Chairman", "Raaj Wood Products leadership"],
});

export default function ChairmanMessageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
