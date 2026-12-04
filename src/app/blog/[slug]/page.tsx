import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleContent from "@/components/blog/ArticleContent";
import { articles } from "@/data/blog";
import { BRAND_NAME, SITE_URL, buildPageMetadata, parseArticleDateIso } from "@/lib/seo";

export function generateStaticParams() {
  return Object.keys(articles).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articles[slug as keyof typeof articles];

  if (!article) {
    return { title: "Article Not Found" };
  }

  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/blog/${slug}`,
    keywords: [
      ...(article.tags ?? []),
      article.category.toLowerCase(),
      "RAAJPANEL blog",
      "plywood guide",
      "blockboard guide",
    ],
    image: article.image,
    type: "article",
    publishedTime: parseArticleDateIso(article.date),
  });
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const article = articles[slug as keyof typeof articles];

  if (!article) {
    notFound();
  }

  const publishedIso = parseArticleDateIso(article.date);
  const articleFaqs = "faqs" in article && Array.isArray(article.faqs) ? article.faqs : [];
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${SITE_URL}/blog/${slug}#article`,
        "headline": article.title,
        "description": article.excerpt,
        "image": article.image.startsWith("http") ? article.image : `${SITE_URL}${article.image}`,
        "datePublished": publishedIso,
        "dateModified": publishedIso,
        "articleSection": article.category,
        "keywords": (article.tags ?? []).join(", "),
        "speakable": {
          "@type": "SpeakableSpecification",
          "cssSelector": ["h1", "[data-speakable='summary']"],
        },
        "author": {
          "@type": "Organization",
          "name": article.author || `${BRAND_NAME} Editorial`,
          "url": SITE_URL,
        },
        "publisher": {
          "@id": `${SITE_URL}/#organization`,
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": `${SITE_URL}/blog/${slug}`,
        },
      },
      ...(articleFaqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "mainEntity": articleFaqs.map((faq: { q: string; a: string }) => ({
                "@type": "Question",
                "name": faq.q,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": faq.a,
                },
              })),
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE_URL },
          { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${SITE_URL}/blog` },
          { "@type": "ListItem", "position": 3, "name": article.title, "item": `${SITE_URL}/blog/${slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <ArticleContent article={article} />
    </>
  );
}
