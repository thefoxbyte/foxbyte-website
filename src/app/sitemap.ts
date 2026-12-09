import type { MetadataRoute } from "next";
import { posts } from "@/content/blog";
import { legalDocs } from "@/content/legal";
import { productPages } from "@/content/product";
import { guidePages } from "@/content/guides";
import { site } from "@/content/site";
import { latestDate } from "@/lib/last-modified";
import { pageLastModified } from "@/lib/page-dates";

type Entry = { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly"; lastModified?: Date };

function day(iso: string): Date | undefined {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return undefined;
  const date = new Date(`${iso}T00:00:00.000Z`);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

const core: Entry[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/product", priority: 0.9, changeFrequency: "monthly" },
  { path: "/ai-agents", priority: 0.9, changeFrequency: "monthly" },
  { path: "/pricing", priority: 0.9, changeFrequency: "monthly" },
  { path: "/download", priority: 0.9, changeFrequency: "monthly" },
  { path: "/use-cases", priority: 0.7, changeFrequency: "monthly" },
  { path: "/security", priority: 0.7, changeFrequency: "monthly" },
  { path: "/regulated", priority: 0.7, changeFrequency: "monthly" },
  { path: "/docs/support", priority: 0.6, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.7, changeFrequency: "monthly" },
  { path: "/why-foxbyte", priority: 0.7, changeFrequency: "monthly" },
  { path: "/docs", priority: 0.8, changeFrequency: "weekly" },
  { path: "/docs/quickstart", priority: 0.8, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.6, changeFrequency: "weekly" },
  { path: "/changelog", priority: 0.6, changeFrequency: "weekly" },
  { path: "/company", priority: 0.5, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.5, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const newestPost = latestDate(posts.map((post) => day(post.date)));
  const entries: Entry[] = [
    ...core.map((entry) => ({
      ...entry,
      lastModified: pageLastModified(entry.path, entry.path === "/blog" ? newestPost : undefined),
    })),
    ...productPages.map((page) => ({ path: page.path, priority: 0.8, changeFrequency: "monthly" as const, lastModified: pageLastModified(page.path) })),
    ...guidePages.map((page) => ({ path: page.path, priority: 0.7, changeFrequency: "monthly" as const, lastModified: pageLastModified(page.path) })),
    ...posts.map((post) => ({ path: `/blog/${post.slug}`, priority: 0.6, changeFrequency: "yearly" as const, lastModified: day(post.date) })),
    ...legalDocs.map((doc) => ({ path: `/legal/${doc.slug}`, priority: 0.3, changeFrequency: "yearly" as const, lastModified: day(doc.updated) })),
  ];
  return entries.map((entry) => ({
    url: `${site.url}${entry.path === "/" ? "" : entry.path}`,
    ...(entry.lastModified ? { lastModified: entry.lastModified } : {}),
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
