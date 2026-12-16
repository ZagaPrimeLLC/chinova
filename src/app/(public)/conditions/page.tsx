import type { Metadata } from "next";
import { Stagger } from "@/components/motion/Stagger";
import { HeroMedia } from "@/components/motion/HeroMedia";
import { siteConfig } from "@/config/site";
import { getCachedConditions } from "@/lib/db/cached";
import {
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Container,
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
      {/* Full-Bleed Photo Hero */}
      <section className="relative w-full min-h-[480px] sm:min-h-[560px] lg:min-h-[640px] flex items-end md:items-center bg-forest-deep text-cream overflow-hidden pt-64 pb-14 md:py-20">
        <HeroMedia
          image="/images/conditions-hero.webp"
          alt="A woman stands at an open window with her eyes closed, taking a slow calm breath"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest-deep from-35% via-forest-deep/85 via-60% to-forest-deep/5 md:bg-gradient-to-r md:from-forest-deep/95 md:from-0% md:via-forest-deep/70 md:via-50% md:to-forest-deep/20"
        />
        <Container size="wide" className="relative z-10">
          <Stagger immediate delay={0.15} className="max-w-3xl">
            <p className="text-[12px] uppercase tracking-[0.2em] text-gold-soft font-semibold mb-3">
              Conditions We Help Treat
            </p>
            <h1 className="font-serif text-[36px] sm:text-[50px] text-cream font-normal leading-tight mb-5">
              Care that sees the whole you
            </h1>
            <p className="text-[16px] sm:text-[18px] text-cream/90 leading-[1.75] mb-8">
              Educational overviews written in plain, respectful language. These pages are
              informational and are not a substitute for an individual clinical evaluation.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button href="/book-appointment" variant="cream" size="lg">
                Book an Appointment
              </Button>
              <Button
                href="/services"
                variant="secondary"
                size="lg"
                className="border-cream/40 text-cream hover:bg-cream hover:text-forest-deep"
              >
                Explore Services
              </Button>
            </div>
          </Stagger>
        </Container>
      </section>

      {/* Conditions Directory */}
      <section className="bg-cream py-16 md:py-24">
        <Container size="wide">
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
