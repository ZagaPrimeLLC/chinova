import { and, asc, count, desc, eq } from "drizzle-orm";
import {
  adminUsers,
  articles,
  conditions,
  faqs,
  getDb,
  newsletterSubscribers,
  services,
  siteSettings,
  teamMembers,
  type AdminUser,
  type Article,
  type Condition,
  type Faq,
  type NewsletterSubscriber,
  type Service,
  type TeamMember,
} from "./index";
import {
  hasDatabase,
  staticArticles,
  staticConditions,
  staticFaqs,
  staticServices,
  staticSiteSettings,
  staticTeamMembers,
} from "./static-content";

/* ============================================================================
 * Public Queries
 * ========================================================================== */

export async function getPublishedServices(): Promise<Service[]> {
  if (!hasDatabase()) return staticServices();
  const db = getDb();
  return db
    .select()
    .from(services)
    .where(eq(services.isPublished, true))
    .orderBy(asc(services.sortOrder), asc(services.title));
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  if (!hasDatabase()) return staticServices().find((s) => s.slug === slug) ?? null;
  const db = getDb();
  const rows = await db
    .select()
    .from(services)
    .where(and(eq(services.slug, slug), eq(services.isPublished, true)))
    .limit(1);
  return rows[0] ?? null;
}

export async function getPublishedConditions(): Promise<Condition[]> {
  if (!hasDatabase()) return staticConditions();
  const db = getDb();
  return db
    .select()
    .from(conditions)
    .where(eq(conditions.isPublished, true))
    .orderBy(asc(conditions.sortOrder), asc(conditions.title));
}

export async function getConditionBySlug(slug: string): Promise<Condition | null> {
  if (!hasDatabase()) return staticConditions().find((c) => c.slug === slug) ?? null;
  const db = getDb();
  const rows = await db
    .select()
    .from(conditions)
    .where(and(eq(conditions.slug, slug), eq(conditions.isPublished, true)))
    .limit(1);
  return rows[0] ?? null;
}

export async function getPublishedTeamMembers(): Promise<TeamMember[]> {
  if (!hasDatabase()) return staticTeamMembers();
  const db = getDb();
  return db
    .select()
    .from(teamMembers)
    .where(eq(teamMembers.isPublished, true))
    .orderBy(asc(teamMembers.sortOrder), asc(teamMembers.name));
}

export async function getTeamMemberBySlug(slug: string): Promise<TeamMember | null> {
  if (!hasDatabase()) return staticTeamMembers().find((m) => m.slug === slug) ?? null;
  const db = getDb();
  const rows = await db
    .select()
    .from(teamMembers)
    .where(and(eq(teamMembers.slug, slug), eq(teamMembers.isPublished, true)))
    .limit(1);
  return rows[0] ?? null;
}

export async function getPublishedArticles(category?: string): Promise<Article[]> {
  if (!hasDatabase()) return staticArticles(category);
  const db = getDb();
  const whereClause = category
    ? and(eq(articles.isPublished, true), eq(articles.category, category))
    : eq(articles.isPublished, true);

  return db
    .select()
    .from(articles)
    .where(whereClause)
    .orderBy(desc(articles.publishedAt), asc(articles.title));
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  if (!hasDatabase()) return staticArticles().find((a) => a.slug === slug) ?? null;
  const db = getDb();
  const rows = await db
    .select()
    .from(articles)
    .where(and(eq(articles.slug, slug), eq(articles.isPublished, true)))
    .limit(1);
  return rows[0] ?? null;
}

export async function getPublishedFaqs(category?: string): Promise<Faq[]> {
  if (!hasDatabase()) return staticFaqs(category);
  const db = getDb();
  const whereClause = category
    ? and(eq(faqs.isPublished, true), eq(faqs.category, category))
    : eq(faqs.isPublished, true);

  return db
    .select()
    .from(faqs)
    .where(whereClause)
    .orderBy(asc(faqs.category), asc(faqs.sortOrder));
}

export async function getSiteSettingsMap(): Promise<
  Record<string, Record<string, unknown>>
> {
  if (!hasDatabase()) return staticSiteSettings();
  const db = getDb();
  const rows = await db.select().from(siteSettings);
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
}

export async function getSiteSetting<T = Record<string, unknown>>(
  key: string
): Promise<T | null> {
  if (!hasDatabase()) return (staticSiteSettings()[key] as T | undefined) ?? null;
  const db = getDb();
  const rows = await db
    .select()
    .from(siteSettings)
    .where(eq(siteSettings.key, key))
    .limit(1);
  return (rows[0]?.value as T | undefined) ?? null;
}

/* ============================================================================
 * Admin & Auth Queries
 * ========================================================================== */

export async function getAdminUserByEmail(email: string): Promise<AdminUser | null> {
  const db = getDb();
  const rows = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.email, email.toLowerCase()))
    .limit(1);
  return rows[0] ?? null;
}

export async function getAllServicesAdmin(): Promise<Service[]> {
  const db = getDb();
  return db
    .select()
    .from(services)
    .orderBy(asc(services.sortOrder), asc(services.title));
}

export async function getAllConditionsAdmin(): Promise<Condition[]> {
  const db = getDb();
  return db
    .select()
    .from(conditions)
    .orderBy(asc(conditions.sortOrder), asc(conditions.title));
}

export async function getAllTeamMembersAdmin(): Promise<TeamMember[]> {
  const db = getDb();
  return db
    .select()
    .from(teamMembers)
    .orderBy(asc(teamMembers.sortOrder), asc(teamMembers.name));
}

export async function getAllArticlesAdmin(): Promise<Article[]> {
  const db = getDb();
  return db
    .select()
    .from(articles)
    .orderBy(desc(articles.publishedAt), asc(articles.title));
}

export async function getAllFaqsAdmin(): Promise<Faq[]> {
  const db = getDb();
  return db
    .select()
    .from(faqs)
    .orderBy(asc(faqs.category), asc(faqs.sortOrder));
}

export async function getAdminDashboardStats() {
  const db = getDb();
  const [
    [publishedServices],
    [publishedConditions],
    [activeSubscribers],
  ] = await Promise.all([
    db
      .select({ value: count() })
      .from(services)
      .where(eq(services.isPublished, true)),
    db
      .select({ value: count() })
      .from(conditions)
      .where(eq(conditions.isPublished, true)),
    db
      .select({ value: count() })
      .from(newsletterSubscribers)
      .where(eq(newsletterSubscribers.isActive, true)),
  ]);

  return {
    publishedServices: publishedServices?.value ?? 0,
    publishedConditions: publishedConditions?.value ?? 0,
    activeSubscribers: activeSubscribers?.value ?? 0,
  };
}

export async function getSubscribersAdmin(): Promise<NewsletterSubscriber[]> {
  const db = getDb();
  return db
    .select()
    .from(newsletterSubscribers)
    .orderBy(desc(newsletterSubscribers.subscribedAt));
}
