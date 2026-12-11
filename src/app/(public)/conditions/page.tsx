import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { getCachedConditions } from "@/lib/db/cached";
import {
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Container,
  SectionHeading,
} from "@/components/ui";
import { ConditionsDirectory } from "@/components/conditions/ConditionsDirectory";

export const metadata: Metadata = {
  title: "Conditions We Help Treat",
  description:
    "Explore non-stigmatizing educational overviews for depression, anxiety, ADHD, bipolar disorder, trauma, OCD, sleep, and postpartum care at Chinova.",
  alternates: { canonical: "/conditions" },
  openGraph: {
    title: `Conditions We Help Treat | ${siteConfig.name}`,
    description:
      "Explore non-stigmatizing educational overviews for depression, anxiety, ADHD, bipolar disorder, trauma, OCD, sleep, and postpartum care at Chinova.",
    url: "/conditions",
  },
};

export default async function ConditionsPage() {
  const conditions = await getCachedConditions();

  return (
    <>
      {/* Hero Section */}
      <section className="bg-sage/70 border-b border-sage-border py-14 md:py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Conditions We Help Treat"
                title="Care that sees the whole you"
                description="Educational overviews written in plain, respectful language. These pages are informational and are not a substitute for an individual clinical evaluation."
                as="h1"
                className="mb-8"
              />
              <div className="flex flex-wrap gap-4">
                <Button href="/book-appointment" variant="primary" size="lg">
                  Book an Appointment
                </Button>
                <Button href="/services" variant="secondary" size="lg">
                  Explore Services
                </Button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-gold/30 shadow-lg aspect-[4/3] bg-cream">
                <Image
                  src="/images/conditions-hero.jpg"
                  alt="Quiet sunlit botanical sanctuary at Chinova Psychiatry & Wellness"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Conditions Directory */}
      <section className="bg-cream py-16 md:py-24">
        <Container>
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
    </>
  );
}
