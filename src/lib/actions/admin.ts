"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { eq } from "drizzle-orm";
import { requireAdminSession } from "@/lib/auth-guard";
import {
  appointmentRequests,
  articles,
  conditions,
  contactMessages,
  faqs,
  getDb,
  services,
  siteSettings,
  teamMembers,
} from "@/lib/db";
import {
  appointmentUpdateSchema,
  articleAdminSchema,
  conditionAdminSchema,
  faqAdminSchema,
  messageActionSchema,
  serviceAdminSchema,
  siteSettingsAdminSchema,
  teamMemberAdminSchema,
} from "@/lib/validations/admin";

function parseLines(raw: string): string[] {
  return raw
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

/* ============================================================================
 * Appointment Requests
 * ========================================================================== */

export async function updateAppointmentRequestAction(input: unknown) {
  await requireAdminSession();
  const parsed = appointmentUpdateSchema.parse(input);
  const db = getDb();

  await db
    .update(appointmentRequests)
    .set({
      status: parsed.status,
      internalNotes: parsed.internalNotes ?? null,
      updatedAt: new Date(),
    })
    .where(eq(appointmentRequests.id, parsed.id));

  revalidatePath("/admin");
  revalidatePath("/admin/appointments");
  return { ok: true };
}

/* ============================================================================
 * Contact Messages
 * ========================================================================== */

export async function toggleMessageReadAction(input: unknown, isRead: boolean) {
  await requireAdminSession();
  const { id } = messageActionSchema.parse(input);
  const db = getDb();

  await db
    .update(contactMessages)
    .set({ isRead })
    .where(eq(contactMessages.id, id));

  revalidatePath("/admin");
  revalidatePath("/admin/messages");
  return { ok: true };
}

export async function toggleMessageArchiveAction(
  input: unknown,
  isArchived: boolean
) {
  await requireAdminSession();
  const { id } = messageActionSchema.parse(input);
  const db = getDb();

  await db
    .update(contactMessages)
    .set({ isArchived })
    .where(eq(contactMessages.id, id));

  revalidatePath("/admin");
  revalidatePath("/admin/messages");
  return { ok: true };
}

export async function deleteMessageAction(input: unknown) {
  await requireAdminSession();
  const { id } = messageActionSchema.parse(input);
  const db = getDb();

  await db.delete(contactMessages).where(eq(contactMessages.id, id));

  revalidatePath("/admin");
  revalidatePath("/admin/messages");
  return { ok: true };
}

/* ============================================================================
 * Content CRUD: Services
 * ========================================================================== */

export async function saveServiceAction(input: unknown) {
  await requireAdminSession();
  const parsed = serviceAdminSchema.parse(input);
  const db = getDb();

  const values = {
    slug: parsed.slug,
    title: parsed.title,
    shortDescription: parsed.shortDescription,
    body: parsed.body,
    icon: parsed.icon,
    imageUrl: parsed.imageUrl || null,
    sortOrder: parsed.sortOrder,
    isPublished: parsed.isPublished,
    seoTitle: parsed.seoTitle || null,
    seoDescription: parsed.seoDescription || null,
  };

  if (parsed.id) {
    await db.update(services).set(values).where(eq(services.id, parsed.id));
  } else {
    await db.insert(services).values(values);
  }

  revalidateTag("services", "max");
  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath(`/services/${parsed.slug}`);
  revalidatePath("/admin/content");
  return { ok: true };
}

export async function deleteServiceAction(id: string) {
  await requireAdminSession();
  const db = getDb();
  await db.delete(services).where(eq(services.id, id));
  revalidateTag("services", "max");
  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/admin/content");
  return { ok: true };
}

/* ============================================================================
 * Content CRUD: Conditions
 * ========================================================================== */

export async function saveConditionAction(input: unknown) {
  await requireAdminSession();
  const parsed = conditionAdminSchema.parse(input);
  const db = getDb();

  const values = {
    slug: parsed.slug,
    title: parsed.title,
    shortDescription: parsed.shortDescription,
    body: parsed.body,
    signs: parseLines(parsed.signsText),
    whenToSeekHelp: parsed.whenToSeekHelp,
    sortOrder: parsed.sortOrder,
    isPublished: parsed.isPublished,
    seoTitle: parsed.seoTitle || null,
    seoDescription: parsed.seoDescription || null,
  };

  if (parsed.id) {
    await db.update(conditions).set(values).where(eq(conditions.id, parsed.id));
  } else {
    await db.insert(conditions).values(values);
  }

  revalidateTag("conditions", "max");
  revalidatePath("/");
  revalidatePath("/conditions");
  revalidatePath(`/conditions/${parsed.slug}`);
  revalidatePath("/admin/content");
  return { ok: true };
}

export async function deleteConditionAction(id: string) {
  await requireAdminSession();
  const db = getDb();
  await db.delete(conditions).where(eq(conditions.id, id));
  revalidateTag("conditions", "max");
  revalidatePath("/");
  revalidatePath("/conditions");
  revalidatePath("/admin/content");
  return { ok: true };
}

/* ============================================================================
 * Content CRUD: Team Members
 * ========================================================================== */

export async function saveTeamMemberAction(input: unknown) {
  await requireAdminSession();
  const parsed = teamMemberAdminSchema.parse(input);
  const db = getDb();

  const values = {
    slug: parsed.slug,
    name: parsed.name,
    title: parsed.title,
    bio: parsed.bio,
    specialties: parseLines(parsed.specialtiesText),
    photoUrl: parsed.photoUrl || null,
    sortOrder: parsed.sortOrder,
    isPublished: parsed.isPublished,
  };

  if (parsed.id) {
    await db.update(teamMembers).set(values).where(eq(teamMembers.id, parsed.id));
  } else {
    await db.insert(teamMembers).values(values);
  }

  revalidateTag("team", "max");
  revalidatePath("/");
  revalidatePath("/team");
  revalidatePath(`/team/${parsed.slug}`);
  revalidatePath("/admin/content");
  return { ok: true };
}

export async function deleteTeamMemberAction(id: string) {
  await requireAdminSession();
  const db = getDb();
  await db.delete(teamMembers).where(eq(teamMembers.id, id));
  revalidateTag("team", "max");
  revalidatePath("/");
  revalidatePath("/team");
  revalidatePath("/admin/content");
  return { ok: true };
}

/* ============================================================================
 * Content CRUD: Articles
 * ========================================================================== */

export async function saveArticleAction(input: unknown) {
  await requireAdminSession();
  const parsed = articleAdminSchema.parse(input);
  const db = getDb();

  const values = {
    slug: parsed.slug,
    title: parsed.title,
    excerpt: parsed.excerpt,
    body: parsed.body,
    category: parsed.category,
    coverImageUrl: parsed.coverImageUrl || null,
    isPublished: parsed.isPublished,
    publishedAt: parsed.isPublished ? new Date() : null,
    seoTitle: parsed.seoTitle || null,
    seoDescription: parsed.seoDescription || null,
  };

  if (parsed.id) {
    await db.update(articles).set(values).where(eq(articles.id, parsed.id));
  } else {
    await db.insert(articles).values(values);
  }

  revalidateTag("articles", "max");
  revalidatePath("/");
  revalidatePath("/resources");
  revalidatePath(`/resources/${parsed.slug}`);
  revalidatePath("/admin/content");
  return { ok: true };
}

export async function deleteArticleAction(id: string) {
  await requireAdminSession();
  const db = getDb();
  await db.delete(articles).where(eq(articles.id, id));
  revalidateTag("articles", "max");
  revalidatePath("/");
  revalidatePath("/resources");
  revalidatePath("/admin/content");
  return { ok: true };
}

/* ============================================================================
 * Content CRUD: FAQs
 * ========================================================================== */

export async function saveFaqAction(input: unknown) {
  await requireAdminSession();
  const parsed = faqAdminSchema.parse(input);
  const db = getDb();

  const values = {
    category: parsed.category,
    question: parsed.question,
    answer: parsed.answer,
    sortOrder: parsed.sortOrder,
    isPublished: parsed.isPublished,
  };

  if (parsed.id) {
    await db.update(faqs).set(values).where(eq(faqs.id, parsed.id));
  } else {
    await db.insert(faqs).values(values);
  }

  revalidateTag("faqs", "max");
  revalidatePath("/faq");
  revalidatePath("/admin/content");
  return { ok: true };
}

export async function deleteFaqAction(id: string) {
  await requireAdminSession();
  const db = getDb();
  await db.delete(faqs).where(eq(faqs.id, id));
  revalidateTag("faqs", "max");
  revalidatePath("/faq");
  revalidatePath("/admin/content");
  return { ok: true };
}

/* ============================================================================
 * Site Settings
 * ========================================================================== */

export async function saveSiteSettingsAction(input: unknown) {
  await requireAdminSession();
  const parsed = siteSettingsAdminSchema.parse(input);
  const db = getDb();

  const entries = [
    {
      key: "clinic_details",
      value: {
        name: "Chinova Psychiatry & Wellness",
        tagline: "Healing Minds · Restoring Balance · Empowering Lives",
        phone: parsed.phone,
        whatsapp: parsed.whatsapp,
        fax: parsed.fax,
        email: parsed.email,
        addressLine1: parsed.addressLine1,
        addressLine2: parsed.addressLine2,
      },
    },
    {
      key: "opening_hours",
      value: {
        weekdays: parsed.weekdaysHours,
        weekend: parsed.weekendHours,
      },
    },
    {
      key: "socials",
      value: {
        linkedin: parsed.linkedin,
        instagram: parsed.instagram,
      },
    },
    {
      key: "crisis_text",
      value: {
        lifeline: "988",
        emergency: "911",
        notice: parsed.crisisNotice,
      },
    },
  ];

  for (const entry of entries) {
    await db
      .insert(siteSettings)
      .values(entry)
      .onConflictDoUpdate({
        target: siteSettings.key,
        set: { value: entry.value },
      });
  }

  revalidateTag("site-settings", "max");
  revalidatePath("/", "layout");
  revalidatePath("/contact");
  revalidatePath("/admin/settings");
  return { ok: true };
}
