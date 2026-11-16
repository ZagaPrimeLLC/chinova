import { config } from "dotenv";
import bcrypt from "bcryptjs";
import { eq, like } from "drizzle-orm";
import {
  adminUsers,
  articles,
  conditions,
  faqs,
  getDb,
  services,
  siteSettings,
  teamMembers,
} from "../lib/db";
import {
  placeholderArticleDrafts,
  placeholderConditions,
  placeholderFaqs,
  placeholderServices,
  placeholderSiteSettings,
  placeholderTeamMembers,
} from "../content/placeholders";

config({ path: ".env.local" });
config({ path: ".env" });

async function seed() {
  const db = getDb();

  console.log("Seeding Chinova database...");

  // 1. Services (upsert by slug)
  for (const item of placeholderServices) {
    await db
      .insert(services)
      .values(item)
      .onConflictDoUpdate({
        target: services.slug,
        set: {
          title: item.title,
          shortDescription: item.shortDescription,
          body: item.body,
          icon: item.icon,
          sortOrder: item.sortOrder,
          isPublished: item.isPublished,
          seoTitle: item.seoTitle,
          seoDescription: item.seoDescription,
        },
      });
  }
  console.log(`- Services upserted (${placeholderServices.length})`);

  // 2. Conditions (upsert by slug)
  for (const item of placeholderConditions) {
    await db
      .insert(conditions)
      .values(item)
      .onConflictDoUpdate({
        target: conditions.slug,
        set: {
          title: item.title,
          shortDescription: item.shortDescription,
          body: item.body,
          signs: item.signs,
          whenToSeekHelp: item.whenToSeekHelp,
          sortOrder: item.sortOrder,
          isPublished: item.isPublished,
          seoTitle: item.seoTitle,
          seoDescription: item.seoDescription,
        },
      });
  }
  console.log(`- Conditions upserted (${placeholderConditions.length})`);

  // 3. Team Members (upsert by slug)
  for (const member of placeholderTeamMembers) {
    await db
      .insert(teamMembers)
      .values(member)
      .onConflictDoUpdate({
        target: teamMembers.slug,
        set: {
          name: member.name,
          title: member.title,
          bio: member.bio,
          specialties: member.specialties,
          sortOrder: member.sortOrder,
          isPublished: member.isPublished,
        },
      });
  }
  console.log(`- Team members upserted (${placeholderTeamMembers.length})`);

  // 4. FAQs (clean up old [PLACEHOLDER] rows, then insert missing)
  await db.delete(faqs).where(like(faqs.question, "[PLACEHOLDER]%"));
  const existingFaqs = await db.select({ question: faqs.question }).from(faqs);
  const existingQuestions = new Set(existingFaqs.map((f) => f.question));
  const newFaqs = placeholderFaqs.filter((f) => !existingQuestions.has(f.question));
  if (newFaqs.length > 0) {
    await db.insert(faqs).values(newFaqs);
  }
  console.log(`- FAQs synced (${newFaqs.length} added)`);

  // 5. Articles / Resources (upsert by slug)
  for (const article of placeholderArticleDrafts) {
    await db
      .insert(articles)
      .values(article)
      .onConflictDoUpdate({
        target: articles.slug,
        set: {
          title: article.title,
          excerpt: article.excerpt,
          body: article.body,
          category: article.category,
          publishedAt: article.publishedAt,
          isPublished: article.isPublished,
          seoTitle: article.seoTitle,
          seoDescription: article.seoDescription,
        },
      });
  }
  console.log(`- Articles upserted (${placeholderArticleDrafts.length})`);

  // 6. Site Settings
  for (const setting of placeholderSiteSettings) {
    await db
      .insert(siteSettings)
      .values(setting)
      .onConflictDoNothing({ target: siteSettings.key });
  }
  console.log(`- Site settings checked/seeded (${placeholderSiteSettings.length})`);

  // 7. Initial Admin User (from ADMIN_EMAIL and ADMIN_PASSWORD env vars)
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (adminEmail && adminPassword) {
    const existing = await db
      .select({ id: adminUsers.id })
      .from(adminUsers)
      .where(eq(adminUsers.email, adminEmail))
      .limit(1);

    if (existing.length === 0) {
      const passwordHash = await bcrypt.hash(adminPassword, 12);
      await db.insert(adminUsers).values({
        email: adminEmail,
        passwordHash,
        name: "Practice Administrator",
        role: "admin",
      });
      console.log(`- Admin user created for ${adminEmail}`);
    } else {
      console.log(`- Admin user already exists for ${adminEmail}`);
    }
  } else {
    console.warn(
      "Skipping admin user seed: ADMIN_EMAIL or ADMIN_PASSWORD not set in environment."
    );
  }

  console.log("Seed complete.");
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  });
