import type { MetadataRoute } from "next";
import { articles } from "@/data/blog";
import { productsData } from "@/data/products";
import { applicationsData } from "@/data/applications";
import { SITE_URL, parseArticleDateIso } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date("2026-12-03T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/products`,
      lastModified: new Date("2026-12-03T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/applications`,
      lastModified: new Date("2026-12-03T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: new Date("2026-12-03T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/why-raajpanel`,
      lastModified: new Date("2026-12-03T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: new Date("2026-12-03T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/about/chairman-message`,
      lastModified: new Date("2026-12-03T00:00:00.000Z"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/downloads`,
      lastModified: new Date("2026-12-03T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: new Date("2026-12-03T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: new Date("2026-08-01T00:00:00.000Z"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: new Date("2026-08-01T00:00:00.000Z"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const productRoutes: MetadataRoute.Sitemap = productsData.map((product) => ({
    url: `${SITE_URL}/products/${product.slug}`,
    lastModified: new Date("2026-12-03T00:00:00.000Z"),
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const applicationRoutes: MetadataRoute.Sitemap = applicationsData.map((app) => ({
    url: `${SITE_URL}/applications/${app.slug}`,
    lastModified: new Date("2026-12-03T00:00:00.000Z"),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogRoutes: MetadataRoute.Sitemap = Object.entries(articles).map(([slug, article]) => ({
    url: `${SITE_URL}/blog/${slug}`,
    lastModified: new Date(parseArticleDateIso(article.date)),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...productRoutes, ...applicationRoutes, ...blogRoutes];
}
