import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Raaj Wood Products (India)",
  description:
    "Learn about RAAJPANEL, the flagship brand of Raaj Wood Products (India), committed to precision calibration, E1 low-emission bonding, and reliable plywood and blockboard manufacturing.",
  path: "/about",
  keywords: [
    "Raaj Wood Products India",
    "about RAAJPANEL",
    "plywood company Karnataka",
    "calibrated panel manufacturer India",
  ],
  image: "/official-logo.png",
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
