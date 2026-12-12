import {
  bigserial,
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const adminUsers = pgTable("admin_users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  name: text("name").notNull(),
  role: text("role").notNull().default("admin"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const services = pgTable(
  "services",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    slug: text("slug").notNull().unique(),
    title: text("title").notNull(),
    shortDescription: text("short_description").notNull(),
    body: text("body").notNull(),
    icon: text("icon").notNull().default("sparkles"),
    imageUrl: text("image_url"),
    sortOrder: integer("sort_order").notNull().default(0),
    isPublished: boolean("is_published").notNull().default(true),
    seoTitle: text("seo_title"),
    seoDescription: text("seo_description"),
  },
  (table) => [
    index("services_published_order_idx").on(table.isPublished, table.sortOrder),
  ]
);

export const conditions = pgTable(
  "conditions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    slug: text("slug").notNull().unique(),
    title: text("title").notNull(),
    shortDescription: text("short_description").notNull(),
    body: text("body").notNull(),
    signs: jsonb("signs").$type<string[]>().notNull().default([]),
    whenToSeekHelp: text("when_to_seek_help").notNull(),
    relatedServiceIds: jsonb("related_service_ids")
      .$type<string[]>()
      .notNull()
      .default([]),
    sortOrder: integer("sort_order").notNull().default(0),
    isPublished: boolean("is_published").notNull().default(true),
    seoTitle: text("seo_title"),
    seoDescription: text("seo_description"),
  },
  (table) => [
    index("conditions_published_order_idx").on(table.isPublished, table.sortOrder),
  ]
);

export const teamMembers = pgTable(
  "team_members",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    slug: text("slug").notNull().unique(),
    name: text("name").notNull(),
    title: text("title").notNull(),
    bio: text("bio").notNull(),
    specialties: jsonb("specialties").$type<string[]>().notNull().default([]),
    photoUrl: text("photo_url"),
    sortOrder: integer("sort_order").notNull().default(0),
    isPublished: boolean("is_published").notNull().default(false),
  },
  (table) => [
    index("team_members_published_order_idx").on(table.isPublished, table.sortOrder),
  ]
);

export const appointmentRequests = pgTable(
  "appointment_requests",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    fullName: text("full_name").notNull(),
    phone: text("phone").notNull(),
    email: text("email").notNull(),
    preferredContact: text("preferred_contact")
      .$type<"phone" | "whatsapp" | "email">()
      .notNull(),
    serviceId: uuid("service_id").references(() => services.id, {
      onDelete: "set null",
    }),
    consultationType: text("consultation_type")
      .$type<"in_person" | "online">()
      .notNull(),
    preferredDate: text("preferred_date").notNull(),
    preferredTime: text("preferred_time")
      .$type<"morning" | "afternoon" | "evening">()
      .notNull(),
    clinicianId: uuid("clinician_id").references(() => teamMembers.id, {
      onDelete: "set null",
    }),
    note: text("note"),
    consentGiven: boolean("consent_given").notNull().default(false),
    // How the patient found us (asked on the form) and the traffic channel the
    // visit came from (set by the site tracker). Marketing attribution only.
    referralSource: text("referral_source"),
    referralDetail: text("referral_detail"),
    trafficSource: text("traffic_source"),
    status: text("status")
      .$type<"new" | "contacted" | "confirmed" | "completed" | "cancelled">()
      .notNull()
      .default("new"),
    internalNotes: text("internal_notes"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("appointment_requests_status_idx").on(table.status),
    index("appointment_requests_created_at_idx").on(table.createdAt),
  ]
);

export const contactMessages = pgTable(
  "contact_messages",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone"),
    subject: text("subject").notNull(),
    message: text("message").notNull(),
    isRead: boolean("is_read").notNull().default(false),
    isArchived: boolean("is_archived").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("contact_messages_read_idx").on(table.isRead, table.isArchived),
    index("contact_messages_created_at_idx").on(table.createdAt),
  ]
);

export const articles = pgTable(
  "articles",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    slug: text("slug").notNull().unique(),
    title: text("title").notNull(),
    excerpt: text("excerpt").notNull(),
    body: text("body").notNull(),
    category: text("category").notNull(),
    coverImageUrl: text("cover_image_url"),
    authorId: uuid("author_id").references(() => teamMembers.id, {
      onDelete: "set null",
    }),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    isPublished: boolean("is_published").notNull().default(false),
    seoTitle: text("seo_title"),
    seoDescription: text("seo_description"),
  },
  (table) => [
    index("articles_published_idx").on(table.isPublished, table.publishedAt),
    index("articles_category_idx").on(table.category),
  ]
);

export const faqs = pgTable(
  "faqs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    category: text("category").notNull(),
    question: text("question").notNull(),
    answer: text("answer").notNull(),
    sortOrder: integer("sort_order").notNull().default(0),
    isPublished: boolean("is_published").notNull().default(true),
  },
  (table) => [
    index("faqs_category_order_idx").on(table.category, table.isPublished, table.sortOrder),
  ]
);

export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull().unique(),
  subscribedAt: timestamp("subscribed_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  isActive: boolean("is_active").notNull().default(true),
});

export const siteSettings = pgTable("site_settings", {
  key: text("key").primaryKey(),
  value: jsonb("value").$type<Record<string, unknown>>().notNull(),
});

export type AdminUser = typeof adminUsers.$inferSelect;
export type Service = typeof services.$inferSelect;
export type Condition = typeof conditions.$inferSelect;
export type TeamMember = typeof teamMembers.$inferSelect;
export type AppointmentRequest = typeof appointmentRequests.$inferSelect;
export type ContactMessage = typeof contactMessages.$inferSelect;
export type Article = typeof articles.$inferSelect;
export type Faq = typeof faqs.$inferSelect;
export type NewsletterSubscriber = typeof newsletterSubscribers.$inferSelect;
export type SiteSetting = typeof siteSettings.$inferSelect;

/**
 * First-party, cookieless website analytics. No IP addresses, names or form
 * contents are stored: `visitorId` is a salted hash that changes every day, and
 * `sessionId` is a random id the browser keeps only until the tab is closed.
 */
export const siteEvents = pgTable(
  "site_events",
  {
    id: bigserial("id", { mode: "number" }).primaryKey(),
    name: text("name").notNull(), // pageview | book_click | call_click | email_click | booking_submitted | contact_submitted
    path: text("path").notNull(),
    referrerHost: text("referrer_host"),
    source: text("source").notNull().default("direct"), // channel: google, zocdoc, psychology_today, facebook, direct ...
    medium: text("medium"),
    campaign: text("campaign"),
    device: text("device"), // mobile | tablet | desktop
    country: text("country"),
    region: text("region"),
    visitorId: text("visitor_id").notNull(),
    sessionId: text("session_id").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("site_events_created_at_idx").on(table.createdAt),
    index("site_events_name_created_idx").on(table.name, table.createdAt),
    index("site_events_session_idx").on(table.sessionId),
  ]
);

export type SiteEvent = typeof siteEvents.$inferSelect;
