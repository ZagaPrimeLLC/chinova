import { Suspense } from "react";
import { Float } from "@/components/motion/Parallax";
import type { Metadata } from "next";
import Link from "next/link";
import { MotionVideo } from "@/components/motion/MotionVideo";
import { loopFor } from "@/config/media";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getCachedArticleBySlug, getCachedArticles } from "@/lib/db/cached";
import { Button, Container, Eyebrow, Skeleton } from "@/components/ui";
import { MarkdownRenderer } from "@/components/shared/MarkdownRenderer";
import { JsonLd } from "@/components/shared/JsonLd";

function estimateReadingTime(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export async function generateStaticParams() {
  const items = await getCachedArticles();
  return items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getCachedArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };

  const title = article.seoTitle ?? article.title;
  const description = article.seoDescription ?? article.excerpt;
  const imageUrl = article.coverImageUrl ?? "/opengraph-image.png";

  return {
    title,
    description,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      type: "article",
      publishedTime: article.publishedAt?.toISOString(),
      url: `/blog/${article.slug}`,
      siteName: siteConfig.name,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: article.title,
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

async function ArticleDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getCachedArticleBySlug(slug);
  if (!article) notFound();

  const minutes = estimateReadingTime(article.body);
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const articleUrl = `${baseUrl}/blog/${article.slug}`;
  const ogImage = article.coverImageUrl
    ? article.coverImageUrl.startsWith("http")
      ? article.coverImageUrl
      : `${baseUrl}${article.coverImageUrl}`
    : `${baseUrl}/opengraph-image.png`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: [ogImage],
    datePublished: article.publishedAt?.toISOString(),
    dateModified: article.publishedAt?.toISOString(),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: baseUrl,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/images/chinova-logo-square.png`,
      },
    },
  };

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <div className="flex items-center gap-3 mb-4">
        <Eyebrow>{article.category}</Eyebrow>
        <span className="inline-flex items-center gap-1 text-[12px] text-ink-muted">
          <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
          {minutes} min read
        </span>
      </div>

      <h1 className="font-serif text-[32px] sm:text-[44px] text-forest-deep font-normal leading-tight mb-5">
        {article.title}
      </h1>
      <p className="text-[18px] text-ink-muted leading-relaxed pb-8 mb-8 border-b border-sage">
        {article.excerpt}
      </p>

      {article.coverImageUrl && (
        <Float className="relative overflow-hidden rounded-2xl border border-sage-border aspect-[3/2] mb-10 bg-sage-low">
          <MotionVideo
            video={loopFor(article.coverImageUrl)}
            poster={article.coverImageUrl}
            alt={article.title}
            priority
            sizes="(max-width: 768px) 100vw, 760px"
          />
        </Float>
      )}

      <MarkdownRenderer content={article.body} />

      <div className="mt-14 pt-8 border-t border-sage flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-[14px] text-ink-muted">
          Educational content only—not a substitute for personal medical advice.
        </p>
        <Button href="/book-appointment" variant="primary" size="md">
          Book an Appointment
        </Button>
      </div>
    </>
  );
}

export default function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <article className="bg-cream py-14 md:py-20">
      <Container size="narrow">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-[14px] font-medium text-ink-muted hover:text-forest-deep mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to the blog</span>
        </Link>

        <Suspense fallback={<Skeleton className="h-72 w-full" />}>
          <ArticleDetailContent params={params} />
        </Suspense>
      </Container>
    </article>
  );
}
