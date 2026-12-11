import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, UserCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getCachedTeamMembers } from "@/lib/db/cached";
import {
  Badge,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Container,
  SectionHeading,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the clinical team at Chinova Psychiatry & Wellness—dedicated to thoughtful, confidential, and personalized care.",
  alternates: { canonical: "/team" },
  openGraph: {
    title: `Our Team | ${siteConfig.name}`,
    description:
      "Meet the clinical team at Chinova Psychiatry & Wellness—dedicated to thoughtful, confidential, and personalized care.",
    url: "/team",
  },
};

export default async function TeamPage() {
  const team = await getCachedTeamMembers();

  return (
    <section className="bg-cream py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Clinical Team"
          title="Compassionate, thoughtful care"
          description="Our practice brings together clinicians committed to unhurried listening, evidence-grounded care, and strict confidentiality."
          as="h1"
          className="mb-14"
        />

        {team.length === 0 ? (
          <Card hoverable={false} className="max-w-2xl">
            <div className="w-12 h-12 rounded-full bg-sage flex items-center justify-center mb-4">
              <UserCheck className="h-5 w-5 text-gold" aria-hidden="true" />
            </div>
            <CardHeader>
              <Badge variant="gold" className="w-fit mb-2">
                [PLACEHOLDER]
              </Badge>
              <CardTitle>Clinician Profiles Coming Soon</CardTitle>
              <CardDescription>
                Verified clinician biographies, credentials, and specialties will appear
                here once published by the practice administrator. You may still request
                a consultation and our intake team will match you with the appropriate
                specialist.
              </CardDescription>
            </CardHeader>
            <div className="flex flex-wrap gap-3">
              <Button href="/book-appointment" variant="primary">
                Book an Appointment
              </Button>
              <Button href="/contact" variant="secondary">
                Contact Intake
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {team.map((member) => (
              <Card
                key={member.id}
                padding="none"
                className="overflow-hidden flex flex-col"
              >
                <div className="h-64 bg-sage-low relative flex items-center justify-center border-b border-sage">
                  {member.photoUrl ? (
                    <Image
                      src={member.photoUrl}
                      alt={member.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-top"
                    />
                  ) : (
                    <UserCheck className="h-12 w-12 text-gold/60" aria-hidden="true" />
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="font-serif text-[22px] text-forest-deep font-medium">
                      {member.name}
                    </h2>
                    <p className="text-[13px] text-gold font-medium mt-0.5 mb-3">
                      {member.title}
                    </p>
                    <p className="text-[14px] text-ink-muted leading-relaxed mb-4 line-clamp-3">
                      {member.bio}
                    </p>
                  </div>
                  <Link
                    href={`/team/${member.slug}`}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-forest-deep hover:text-gold transition-colors"
                  >
                    <span>Read full profile</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
