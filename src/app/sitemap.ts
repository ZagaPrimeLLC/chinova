import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import {
  getCachedArticles,
  getCachedConditions,
  getCachedServices,
  getCachedTeamMembers,
} from "@/lib/db/cached";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url.replace(/\/$/, "");

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/conditions",
    "/team",
    "/blog",
    "/events",
    "/insurance",
    "/faq",
    "/contact",
    "/book-appointment",
    "/privacy-policy",
    "/terms",
    "/notice-of-privacy-practices",
    "/accessibility",
  ].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const [services, conditions, team, articles] = await Promise.all([
    getCachedServices().catch(() => []),
    getCachedConditions().catch(() => []),
    getCachedTeamMembers().catch(() => []),
    getCachedArticles().catch(() => []),
  ]);

  const dynamicRoutes = [
    ...services.map((s) => ({
      url: `${base}/services/${s.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...conditions.map((c) => ({
      url: `${base}/conditions/${c.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...team.map((t) => ({
      url: `${base}/team/${t.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...articles.map((a) => ({
      url: `${base}/blog/${a.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  return [...staticRoutes, ...dynamicRoutes];
}
