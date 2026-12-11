import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { getCachedArticles } from "@/lib/db/cached";
import { Card, CardDescription, CardHeader, CardTitle, Container } from "@/components/ui";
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
    <>
      <section className="relative w-full min-h-[380px] sm:min-h-[440px] flex items-center bg-forest-deep text-cream overflow-hidden py-20">
        <Image
          src="/images/blog-depression-anxiety.jpg"
          alt="Mental health resources and journal at Chinova Psychiatry & Wellness"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-forest-deep/95 via-forest-deep/80 to-forest-deep/50"
        />
        <Container size="wide" className="relative z-10">
          <div className="max-w-3xl">
            <p className="text-[12px] uppercase tracking-[0.2em] text-gold-soft font-semibold mb-3">
              Resources &amp; Journal
            </p>
            <h1 className="font-serif text-[36px] sm:text-[50px] text-cream font-normal leading-tight mb-5">
              Mindful health essays &amp; guides
            </h1>
            <p className="text-[16px] sm:text-[18px] text-cream/90 leading-[1.75]">
              Calm, evidence-informed guides on recognizing symptoms, daily prevention,
              and coordinated psychiatric and therapeutic care.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-cream py-16 md:py-24">
        <Container size="wide">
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
    </>
  );
}
