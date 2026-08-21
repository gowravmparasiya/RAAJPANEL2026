import { notFound } from "next/navigation";
import ArticleContent from "@/components/blog/ArticleContent";

import { articles } from "@/data/blog";


export function generateStaticParams() {
  return [
    { slug: "termite-and-borer-resistance" },
    { slug: "designing-luxury-villas" },
    { slug: "modern-technology-on-the-indian-factory-floor" },
    { slug: "choosing-the-right-plywood-for-modular-kitchens" },
    { slug: "the-science-of-zero-gap-calibration" },
    { slug: "a-buyers-guide-to-panel-thickness" },
    { slug: "blockboard-vs-particle-board" },
    { slug: "top-10-applications-of-plywood" },
  ];
}

interface Block {
  type: string;
  text?: string;
  items?: string[];
  headers?: string[];
  rows?: string[][];
  src?: string;
  alt?: string;
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const article = articles[resolvedParams.slug as keyof typeof articles];

  if (!article) {
    notFound();
  }

  return <ArticleContent article={article} />;
}
