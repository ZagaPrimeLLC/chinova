import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Info } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getCachedConditionBySlug, getCachedConditions } from "@/lib/db/cached";
import { Button, Card, Container, Eyebrow, Skeleton } from "@/components/ui";
import { MarkdownRenderer } from "@/components/shared/MarkdownRenderer";

export async function generateStaticParams() {
  const items = await getCachedConditions();
  return items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const condition = await getCachedConditionBySlug(slug);
  if (!condition) return { title: "Condition Not Found" };

  const title = condition.seoTitle ?? condition.title;
  const description = condition.seoDescription ?? condition.shortDescription;

  return {
    title,
    description,
    alternates: { canonical: `/conditions/${condition.slug}` },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url: `/conditions/${condition.slug}`,
      images: [
        {
          url: "/images/conditions-hero.webp",
          width: 1200,
          height: 630,
          alt: condition.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: ["/images/conditions-hero.webp"],
    },
  };
}

async function ConditionDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const condition = await getCachedConditionBySlug(slug);
  if (!condition) notFound();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      <div className="lg:col-span-8 space-y-8">
        <div>
          <Eyebrow className="mb-3">Educational Overview</Eyebrow>
          <h1 className="font-serif text-[34px] sm:text-[46px] text-forest-deep font-normal leading-tight mb-4">
            {condition.title}
          </h1>
          <p className="text-[18px] text-ink-muted leading-relaxed">
            {condition.shortDescription}
          </p>
        </div>

        <MarkdownRenderer content={condition.body} />

        {condition.signs.length > 0 && (
          <Card hoverable={false} className="bg-sage-low">
            <h2 className="font-serif text-[22px] text-forest-deep font-medium mb-4">
              Common Experiences People Notice
            </h2>
            <ul className="space-y-2.5 text-[15px] text-ink-muted">
              {condition.signs.map((sign, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 rounded-full bg-gold shrink-0"
                  />
                  <span>{sign}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}

        <Card hoverable={false}>
          <div className="flex items-start gap-3">
            <Info className="h-5 w-5 text-gold shrink-0 mt-1" aria-hidden="true" />
            <div>
              <h2 className="font-serif text-[20px] text-forest-deep font-medium mb-2">
                When to Consider Reaching Out
              </h2>
              <p className="text-[15px] text-ink-muted leading-relaxed">
                {condition.whenToSeekHelp}
              </p>
            </div>
          </div>
        </Card>
      </div>

      <aside className="lg:col-span-4 space-y-6">
        <Card hoverable={false} className="bg-forest text-cream border-forest">
          <h2 className="font-serif text-[22px] text-cream font-normal mb-3">
            Explore Support at Your Pace
          </h2>
          <p className="text-[14px] text-sage/90 leading-relaxed mb-6">
            This overview is for general education and does not constitute a diagnosis.
            Schedule a confidential consultation to speak with a clinician.
          </p>
          <Button href="/book-appointment" variant="cream" className="w-full">
            Book an Appointment
          </Button>
        </Card>
      </aside>
    </div>
  );
}

export default function ConditionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <section className="bg-cream py-14 md:py-20">
      <Container>
        <Link
          href="/conditions"
          className="inline-flex items-center gap-2 text-[14px] font-medium text-ink-muted hover:text-forest-deep mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to all conditions</span>
        </Link>

        <Suspense fallback={<Skeleton className="h-72 w-full" />}>
          <ConditionDetailContent params={params} />
        </Suspense>
      </Container>
    </section>
  );
}
