import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getCachedConditions } from "@/lib/db/cached";
import { Button, Card, CardDescription, CardHeader, CardTitle, Container, SectionHeading } from "@/components/ui";
import { ConditionsDirectory } from "@/components/conditions/ConditionsDirectory";

export const metadata: Metadata = {
  title: "Conditions We Support",
  description:
    "Explore non-stigmatizing educational overviews for anxiety, depression, adult ADHD, sleep, and burnout care at Chinova.",
  alternates: { canonical: "/conditions" },
  openGraph: {
    title: `Conditions We Support | ${siteConfig.name}`,
    description:
      "Explore non-stigmatizing educational overviews for anxiety, depression, adult ADHD, sleep, and burnout care at Chinova.",
    url: "/conditions",
  },
};

export default async function ConditionsPage() {
  const conditions = await getCachedConditions();

  return (
    <section className="bg-cream py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Areas of Focus"
          title="Specialized care for what you are experiencing"
          description="Educational overviews written in plain, respectful language. These pages are informational and are not a substitute for an individual clinical evaluation."
          as="h1"
          className="mb-10"
        />

        {conditions.length === 0 ? (
          <Card hoverable={false} className="max-w-xl">
            <CardHeader>
              <CardTitle>Conditions Directory Updating</CardTitle>
              <CardDescription>
                No published condition guides are listed yet. Please contact us to discuss
                your questions in confidence.
              </CardDescription>
            </CardHeader>
            <Button href="/contact" variant="secondary">
              Contact Practice
            </Button>
          </Card>
        ) : (
          <ConditionsDirectory conditions={conditions} />
        )}
      </Container>
    </section>
  );
}
