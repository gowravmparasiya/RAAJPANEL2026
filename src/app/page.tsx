import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import HomeClient from "./HomeClient";
import { HOME_FAQS, SITE_URL, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "RAAJPANEL | The King of Ply — No. 1 Plywood Distributors in India",
  description:
    "RAAJPANEL (The King of Ply) by Raaj Wood Products (India) — India's No. 1 plywood distributors for 100% Zero-Gap Calibrated Pinewood Blockboard (up to 10x4 ft) and 4-times pressed MR & BWP Calibrated Plywood.",
  path: "/",
  keywords: [
    "RAAJPANEL The King of Ply",
    "The King of Ply",
    "number 1 plywood distributors",
    "No. 1 plywood distributors in India",
    "No. 1 plywood distributors in Bangalore",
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

  const homeFaqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "url": SITE_URL,
    "mainEntity": HOME_FAQS.map((item) => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd) }}
      />
      <HomeClient blogPosts={blogPosts} faqs={HOME_FAQS} />
    </>
  );
}
