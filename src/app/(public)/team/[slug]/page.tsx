import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, UserCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getCachedTeamMemberBySlug, getCachedTeamMembers } from "@/lib/db/cached";
import { Badge, Button, Card, Container, Eyebrow, Skeleton } from "@/components/ui";

export async function generateStaticParams() {
  const items = await getCachedTeamMembers();
  return items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const member = await getCachedTeamMemberBySlug(slug);
  if (!member) return { title: "Clinician Not Found" };

  return {
    title: `${member.name} — ${member.title}`,
    description: member.bio.slice(0, 155),
    alternates: { canonical: `/team/${member.slug}` },
    openGraph: {
      title: `${member.name} | ${siteConfig.name}`,
      description: member.bio.slice(0, 155),
      url: `/team/${member.slug}`,
    },
  };
}

async function TeamMemberDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = await getCachedTeamMemberBySlug(slug);
  if (!member) notFound();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <div className="lg:col-span-4">
        <Card padding="none" hoverable={false} className="overflow-hidden">
          <div className="aspect-[4/5] bg-sage-low relative flex items-center justify-center">
            {member.photoUrl ? (
              <Image
                src={member.photoUrl}
                alt={member.name}
                fill
                sizes="(max-width: 1024px) 100vw, 360px"
                className="object-cover"
              />
            ) : (
              <UserCheck className="h-16 w-16 text-gold/60" aria-hidden="true" />
            )}
          </div>
        </Card>
      </div>

      <div className="lg:col-span-8">
        <Eyebrow className="mb-3">{member.title}</Eyebrow>
        <h1 className="font-serif text-[34px] sm:text-[44px] text-forest-deep font-normal leading-tight mb-6">
          {member.name}
        </h1>
        <p className="text-[16px] text-ink-muted leading-[1.75] whitespace-pre-line mb-8">
          {member.bio}
        </p>

        {member.specialties.length > 0 && (
          <div className="mb-8">
            <h2 className="font-serif text-[20px] text-forest-deep font-medium mb-3">
              Areas of Focus
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {member.specialties.map((spec) => (
                <Badge key={spec} variant="sage">
                  {spec}
                </Badge>
              ))}
            </div>
          </div>
        )}

        <Button href="/book-appointment" variant="primary" size="lg">
          Request a Consultation
        </Button>
      </div>
    </div>
  );
}

export default function TeamMemberDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <section className="bg-cream py-14 md:py-20">
      <Container>
        <Link
          href="/team"
          className="inline-flex items-center gap-2 text-[14px] font-medium text-ink-muted hover:text-forest-deep mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to our team</span>
        </Link>

        <Suspense fallback={<Skeleton className="h-72 w-full" />}>
          <TeamMemberDetailContent params={params} />
        </Suspense>
      </Container>
    </section>
  );
}
