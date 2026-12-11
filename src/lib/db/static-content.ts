/**
 * Built in content used when DATABASE_URL is not configured.
 * It mirrors what `npm run db:seed` writes to the database, so the public
 * site can build and run without a database. Forms and /admin need one.
 */
import {
  placeholderArticleDrafts,
  placeholderConditions,
  placeholderFaqs,
  placeholderServices,
  placeholderSiteSettings,
  placeholderTeamMembers,
} from "@/content/placeholders";
import type {
  Article,
  Condition,
  Faq,
  Service,
  TeamMember,
} from "@/db/schema";

export function hasDatabase(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

const byOrderThen =
  <T extends { sortOrder: number }>(key: (item: T) => string) =>
  (a: T, b: T) =>
    a.sortOrder - b.sortOrder || key(a).localeCompare(key(b));

export function staticServices(): Service[] {
  return placeholderServices
    .map((s) => ({
      id: `static-service-${s.slug}`,
      slug: s.slug,
      title: s.title,
      shortDescription: s.shortDescription,
      body: s.body,
      icon: s.icon ?? "sparkles",
      imageUrl: s.imageUrl ?? null,
      sortOrder: s.sortOrder ?? 0,
      isPublished: s.isPublished ?? true,
      seoTitle: s.seoTitle ?? null,
      seoDescription: s.seoDescription ?? null,
    }))
    .filter((s) => s.isPublished)
    .sort(byOrderThen((s) => s.title));
}

export function staticConditions(): Condition[] {
  return placeholderConditions
    .map((c) => ({
      id: `static-condition-${c.slug}`,
      slug: c.slug,
      title: c.title,
      shortDescription: c.shortDescription,
      body: c.body,
      signs: [...(c.signs ?? [])],
      whenToSeekHelp: c.whenToSeekHelp,
      relatedServiceIds: [] as string[],
      sortOrder: c.sortOrder ?? 0,
      isPublished: c.isPublished ?? true,
      seoTitle: c.seoTitle ?? null,
      seoDescription: c.seoDescription ?? null,
    }))
    .filter((c) => c.isPublished)
    .sort(byOrderThen((c) => c.title));
}

export function staticTeamMembers(): TeamMember[] {
  return placeholderTeamMembers
    .map((m) => ({
      id: `static-team-${m.slug}`,
      slug: m.slug,
      name: m.name,
      title: m.title,
      bio: m.bio,
      specialties: [...(m.specialties ?? [])],
      photoUrl: m.photoUrl ?? null,
      sortOrder: m.sortOrder ?? 0,
      isPublished: m.isPublished ?? false,
    }))
    .filter((m) => m.isPublished)
    .sort(byOrderThen((m) => m.name));
}

export function staticArticles(category?: string): Article[] {
  return placeholderArticleDrafts
    .map((a) => ({
      id: `static-article-${a.slug}`,
      slug: a.slug,
      title: a.title,
      excerpt: a.excerpt,
      body: a.body,
      category: a.category,
      coverImageUrl: a.coverImageUrl ?? null,
      authorId: null,
      publishedAt: a.publishedAt ?? null,
      isPublished: a.isPublished ?? false,
      seoTitle: a.seoTitle ?? null,
      seoDescription: a.seoDescription ?? null,
    }))
    .filter((a) => a.isPublished && (!category || a.category === category))
    .sort(
      (a, b) =>
        (b.publishedAt?.getTime() ?? 0) - (a.publishedAt?.getTime() ?? 0) ||
        a.title.localeCompare(b.title)
    );
}

export function staticFaqs(category?: string): Faq[] {
  return placeholderFaqs
    .map((f, index) => ({
      id: `static-faq-${index}`,
      category: f.category,
      question: f.question,
      answer: f.answer,
      sortOrder: f.sortOrder ?? 0,
      isPublished: f.isPublished ?? true,
    }))
    .filter((f) => f.isPublished && (!category || f.category === category))
    .sort(
      (a, b) =>
        a.category.localeCompare(b.category) || a.sortOrder - b.sortOrder
    );
}

export function staticSiteSettings(): Record<string, Record<string, unknown>> {
  return Object.fromEntries(
    placeholderSiteSettings.map((s) => [
      s.key,
      s.value as Record<string, unknown>,
    ])
  );
}
