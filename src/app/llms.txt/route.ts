import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import {
  getCachedArticles,
  getCachedConditions,
  getCachedFaqs,
  getCachedServices,
  getCachedTeamMembers,
} from "@/lib/db/cached";

/**
 * Answer Engine Optimization (AEO) machine-readable summary (/llms.txt).
 * Provides AI assistants and search agents with verified clinic facts, services,
 * conditions, insurance plans, FAQs, and article links.
 */
export const dynamic = "force-static";

export async function GET() {
  const base = siteConfig.url.replace(/\/$/, "");

  const [services, conditions, team, faqs, articles] = await Promise.all([
    getCachedServices().catch(() => []),
    getCachedConditions().catch(() => []),
    getCachedTeamMembers().catch(() => []),
    getCachedFaqs().catch(() => []),
    getCachedArticles().catch(() => []),
  ]);

  const lines: string[] = [
    `# ${siteConfig.name}`,
    ``,
    `> ${siteConfig.tagline}`,
    ``,
    `${siteConfig.description}`,
    ``,
    `## Practice & Contact Details`,
    `- **Address:** ${siteConfig.contact.addressLine1}, ${siteConfig.contact.addressLine2}`,
    `- **Main Phone:** ${siteConfig.contact.phoneDisplay}`,
    `- **Fax / Provider Referrals:** ${siteConfig.contact.faxDisplay}`,
    `- **Email:** ${siteConfig.contact.email}`,
    `- **Care Modes:** In-person in Short Hills, NJ and secure telehealth across New Jersey`,
    `- **New Patient Availability:** Accepting new patients (appointments often available within 7 days)`,
    `- **Accepted Insurance:** ${siteConfig.acceptedInsurance.join(", ")} (self-pay also available; please verify specific plan before scheduling)`,
    `- **Crisis Support:** ${siteConfig.crisis.fullNotice}`,
    ``,
    `## Clinical Leadership`,
    ...team.map(
      (m) => `- **${m.name}** (${m.title}): ${m.bio} [${base}/team/${m.slug}]`
    ),
    ``,
    `## Services`,
    ...services.map(
      (s) => `- **${s.title}**: ${s.shortDescription} [${base}/services/${s.slug}]`
    ),
    ``,
    `## Conditions We Help Treat`,
    ...conditions.map(
      (c) => `- **${c.title}**: ${c.shortDescription} [${base}/conditions/${c.slug}]`
    ),
    ``,
    `## Frequently Asked Questions`,
    ...faqs.map((f) => `- **${f.question}** ${f.answer}`),
    ``,
    `## Blog Articles`,
    ...articles.map(
      (a) => `- **${a.title}** (${a.category}): ${a.excerpt} [${base}/blog/${a.slug}]`
    ),
    ``,
    `## Key URLs`,
    `- Home: ${base}/`,
    `- Book Appointment: ${base}/book-appointment`,
    `- Contact: ${base}/contact`,
    `- Insurance: ${base}/insurance`,
    `- Blog: ${base}/blog`,
    `- Events: ${base}/events`,
    `- Sitemap: ${base}/sitemap.xml`,
  ];

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
