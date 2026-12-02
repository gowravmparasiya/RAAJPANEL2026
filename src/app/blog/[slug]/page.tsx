import { notFound } from "next/navigation";
import ArticleContent from "@/components/blog/ArticleContent";

import { articles } from "@/data/blog";


export function generateStaticParams() {
  return Object.keys(articles).map((slug) => ({ slug }));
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
