import { z } from "zod";

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const appointmentUpdateSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["new", "contacted", "confirmed", "completed", "cancelled"]),
  internalNotes: z.string().max(2000).optional().nullable(),
});

export const messageActionSchema = z.object({
  id: z.string().uuid(),
});

export const serviceAdminSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(slugRegex, "Slug must be lowercase letters, numbers, and hyphens."),
  title: z.string().trim().min(2).max(160),
  shortDescription: z.string().trim().min(10).max(400),
  body: z.string().trim().min(10),
  icon: z.string().trim().min(1).max(40).default("sparkles"),
  imageUrl: z.string().trim().optional().nullable(),
  sortOrder: z.coerce.number().int().min(0).default(0),
  isPublished: z.boolean().default(true),
  seoTitle: z.string().trim().max(160).optional().nullable(),
  seoDescription: z.string().trim().max(320).optional().nullable(),
});

export const conditionAdminSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(slugRegex, "Slug must be lowercase letters, numbers, and hyphens."),
  title: z.string().trim().min(2).max(160),
  shortDescription: z.string().trim().min(10).max(400),
  body: z.string().trim().min(10),
  signsText: z.string().optional().default(""),
  whenToSeekHelp: z.string().trim().min(10),
  sortOrder: z.coerce.number().int().min(0).default(0),
  isPublished: z.boolean().default(true),
  seoTitle: z.string().trim().max(160).optional().nullable(),
  seoDescription: z.string().trim().max(320).optional().nullable(),
});

export const teamMemberAdminSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(slugRegex, "Slug must be lowercase letters, numbers, and hyphens."),
  name: z.string().trim().min(2).max(120),
  title: z.string().trim().min(2).max(120),
  bio: z.string().trim().min(10),
  specialtiesText: z.string().optional().default(""),
  photoUrl: z.string().trim().optional().nullable(),
  sortOrder: z.coerce.number().int().min(0).default(0),
  isPublished: z.boolean().default(false),
});

export const articleAdminSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(140)
    .regex(slugRegex, "Slug must be lowercase letters, numbers, and hyphens."),
  title: z.string().trim().min(2).max(200),
  excerpt: z.string().trim().min(10).max(500),
  body: z.string().trim().min(10),
  category: z.string().trim().min(2).max(80),
  coverImageUrl: z.string().trim().optional().nullable(),
  isPublished: z.boolean().default(false),
  seoTitle: z.string().trim().max(160).optional().nullable(),
  seoDescription: z.string().trim().max(320).optional().nullable(),
});

export const faqAdminSchema = z.object({
  id: z.string().uuid().optional(),
  category: z.string().trim().min(2).max(80),
  question: z.string().trim().min(5).max(300),
  answer: z.string().trim().min(5).max(2000),
  sortOrder: z.coerce.number().int().min(0).default(0),
  isPublished: z.boolean().default(true),
});

export const siteSettingsAdminSchema = z.object({
  phone: z.string().trim().min(5).max(40),
  whatsapp: z.string().trim().min(5).max(40),
  fax: z.string().trim().max(40).optional().default(""),
  email: z.string().trim().email(),
  addressLine1: z.string().trim().min(3).max(160),
  addressLine2: z.string().trim().min(3).max(160),
  weekdaysHours: z.string().trim().min(3).max(120),
  weekendHours: z.string().trim().min(3).max(120),
  linkedin: z.string().trim().optional().default(""),
  instagram: z.string().trim().optional().default(""),
  crisisNotice: z.string().trim().min(10).max(600),
});
