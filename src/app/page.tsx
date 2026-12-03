import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import HomeClient from "./HomeClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "RAAJPANEL | Calibrated Plywood & 100% Zero-Gap Blockboard Manufacturer in India",
  description:
    "Explore RAAJPANEL by Raaj Wood Products (India): India's 1st 100% Zero-Gap Calibrated Pinewood Blockboard (up to 10x4 ft) and 4-times pressed MR & BWP Calibrated Plywood with E1 low-emission resin.",
  path: "/",
  keywords: [
    "best plywood manufacturer in Bangalore",
    "best plywood manufacturers in Karnataka",
    "100% zero-gap blockboard India",
    "calibrated plywood 18mm 19mm",
    "waterproof plywood for modular kitchen",
  ],
  image: "/hero-board-highres.jpg",
});

export default function Home() {
  const blogPosts = [
    {
      id: "termite-and-borer-resistance",
      category: "MATERIALS",
      time: "5 MIN",
      title: "Termite and Borer Resistance: Fact vs Marketing",
      desc: "What actually protects an engineered panel from pests — and how to read a specification sheet so you know the protection is real.",
      author: "RAAJPANEL Editorial",
      date: "3 Aug 2026",
      img: "/blog/post1.jpg"
    },
    {
      id: "designing-luxury-villas",
      category: "ARCHITECTURE",
      time: "6 MIN",
      title: "Designing Luxury Villas with Engineered Wood",
      desc: "How leading interior dealers are using calibrated panels to achieve seamless surfaces, hidden joinery and a refined material language in high-end residences.",
      author: "RAAJPANEL Editorial",
      date: "3 Aug 2026",
      img: "/blog/post2.png"
    },
    {
      id: "modern-technology-on-the-indian-factory-floor",
      category: "TECHNOLOGY",
      time: "8 MIN",
      title: "Modern Technology on the Indian Factory Floor",
      desc: "Inside the machinery and process control that let a homegrown manufacturer compete with international material brands on precision and consistency.",
      author: "RAAJPANEL Editorial",
      date: "3 Aug 2026",
      img: "/blog/post3.png"
    }
  ];

  return <HomeClient blogPosts={blogPosts} />;
}
