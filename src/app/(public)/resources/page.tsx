import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getCachedArticles } from "@/lib/db/cached";
import { Card, CardDescription, CardHeader, CardTitle, Container, SectionHeading } from "@/components/ui";
import { ResourcesDirectory } from "@/components/resources/ResourcesDirectory";
import { NewsletterSignup } from "@/components/shared/NewsletterSignup";

export const metadata: Metadata = {
  title: "Resources & Journal",
  description:
    "Plain-language essays and guides on mental wellness, sleep architecture, and navigating psychiatric care.",
  alternates: { canonical: "/resources" },
  openGraph: {
    title: `Resources & Journal | ${siteConfig.name}`,
    description:
      "Plain-language essays and guides on mental wellness, sleep architecture, and navigating psychiatric care.",
    url: "/resources",
  },
};

export default async function ResourcesPage() {
  const articles = await getCachedArticles();

  return (
    <section className="bg-cream py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Resources & Journal"
          title="Mindful health essays &amp; guides"
          description="Calm, evidence-informed reflections written without clinical jargon."
          as="h1"
          className="mb-12"
        />

        {articles.length === 0 ? (
          <Card hoverable={false} className="max-w-2xl mb-12">
            <CardHeader>
              <CardTitle>Journal Articles in Preparation</CardTitle>
              <CardDescription>
                Our editorial essays are currently in draft review and will appear here
                once published. Subscribe below to receive updates when new guides are
                released.
              </CardDescription>
            </CardHeader>
          </Card>
        ) : (
          <div className="mb-14">
            <ResourcesDirectory articles={articles} />
          </div>
        )}

        <NewsletterSignup />
      </Container>
    </section>
  );
}
