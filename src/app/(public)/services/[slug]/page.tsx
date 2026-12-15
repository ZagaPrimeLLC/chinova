import { Suspense } from "react";
import { loopFor } from "@/config/media";
import { MotionVideo } from "@/components/motion/MotionVideo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarCheck, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getCachedServiceBySlug, getCachedServices } from "@/lib/db/cached";
import { Button, Card, Container, Eyebrow, Skeleton } from "@/components/ui";
import { MarkdownRenderer } from "@/components/shared/MarkdownRenderer";

export async function generateStaticParams() {
  const items = await getCachedServices();
  return items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getCachedServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };

  const title = service.seoTitle ?? service.title;
  const description = service.seoDescription ?? service.shortDescription;
  const imageUrl = service.imageUrl ?? "/opengraph-image.png";

  return {
    title,
    description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url: `/services/${service.slug}`,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: service.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [imageUrl],
    },
  };
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [service, allServices] = await Promise.all([
    getCachedServiceBySlug(slug),
    getCachedServices(),
  ]);

  if (!service) notFound();

  const otherServices = allServices.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      <div className="lg:col-span-8">
        <Eyebrow className="mb-3">Clinical Service</Eyebrow>
        <h1 className="font-serif text-[34px] sm:text-[46px] text-forest-deep font-normal leading-tight mb-5">
          {service.title}
        </h1>
        <p className="text-[18px] text-ink-muted leading-relaxed mb-8 pb-8 border-b border-sage">
          {service.shortDescription}
        </p>

        {service.imageUrl && (
          <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-2xl border border-sage-border bg-sage-low">
            <MotionVideo
              video={loopFor(service.imageUrl)}
              poster={service.imageUrl}
              alt={service.title}
              priority
              sizes="(max-width: 1024px) 100vw, 760px"
            />
          </div>
        )}

        <MarkdownRenderer content={service.body} />
      </div>

      <aside className="lg:col-span-4 space-y-6">
        <Card hoverable={false} className="bg-sage-low">
          <div className="flex items-center gap-2.5 text-forest-deep font-serif text-[20px] font-medium mb-3">
            <CalendarCheck className="h-5 w-5 text-gold" aria-hidden="true" />
            <span>Begin in Confidence</span>
          </div>
          <p className="text-[14px] text-ink-muted leading-relaxed mb-5">
            Request an initial consultation in-person or online. Our intake team
            responds promptly and discreetly.
          </p>
          <Button href="/book-appointment" variant="primary" className="w-full mb-3">
            Book an Appointment
          </Button>
          <div className="flex items-center justify-center gap-1.5 text-[12px] text-ink-muted">
            <ShieldCheck className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>Confidential private practice</span>
          </div>
        </Card>

        {otherServices.length > 0 && (
          <Card hoverable={false}>
            <h2 className="font-serif text-[19px] text-forest-deep font-medium mb-3">
              Other Services
            </h2>
            <ul className="space-y-2.5 text-[14px]">
              {otherServices.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/services/${item.slug}`}
                    className="text-ink-muted hover:text-forest-deep transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </aside>
    </div>
  );
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <section className="bg-cream py-14 md:py-20">
      <Container>
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-[14px] font-medium text-ink-muted hover:text-forest-deep mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to all services</span>
        </Link>

        <Suspense fallback={<Skeleton className="h-72 w-full" />}>
          <ServiceDetailContent params={params} />
        </Suspense>
      </Container>
    </section>
  );
}
