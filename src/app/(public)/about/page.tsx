import type { Metadata } from "next";
import { Stagger } from "@/components/motion/Stagger";
import { HeroMedia } from "@/components/motion/HeroMedia";
import { Lock, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Container,
  LotusDivider,
  SectionHeading,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Chinova Psychiatry & Wellness—our philosophy, values, and commitment to calm, confidential care.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About Us | ${siteConfig.name}`,
    description:
      "Learn about Chinova Psychiatry & Wellness—our philosophy, values, and commitment to calm, confidential care.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      {/* Full-Bleed Photo Hero */}
      <section className="relative w-full min-h-[480px] sm:min-h-[560px] lg:min-h-[640px] flex items-end md:items-center bg-forest-deep text-cream overflow-hidden pt-64 pb-14 md:py-20">
        <HeroMedia
          image="/images/about-hero.webp"
          alt="A visitor is welcomed with a handshake in the practice waiting room"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest-deep from-35% via-forest-deep/85 via-60% to-forest-deep/5 md:bg-gradient-to-r md:from-forest-deep/95 md:from-0% md:via-forest-deep/70 md:via-50% md:to-forest-deep/20"
        />
        <Container size="wide" className="relative z-10">
          <Stagger immediate delay={0.15} className="max-w-3xl">
            <p className="text-[12px] uppercase tracking-[0.2em] text-gold-soft font-semibold mb-3">
              Our Practice
            </p>
            <h1 className="font-serif text-[36px] sm:text-[50px] text-cream font-normal leading-tight mb-5">
              A quiet sanctuary for thoughtful psychiatric care.
            </h1>
            <p className="text-[16px] sm:text-[18px] text-cream/90 leading-[1.75] mb-8">
              Chinova was founded on a simple conviction: mental healthcare should feel
              calm, unhurried, and deeply respectful of the person seeking support.
              Whether you are navigating persistent anxiety, mood shifts, burnout, or a
              major life transition, we take the time to understand your whole context.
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

      <section className="bg-sage py-16 md:py-24 border-y border-sage-border">
        <Container size="wide">
          <SectionHeading
            eyebrow="Our Pillars"
            title="Compassionate · Personalized · Excellence"
            align="center"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            <Card hoverable={false}>
              <div className="w-12 h-12 rounded-2xl bg-sage-low border border-gold/30 flex items-center justify-center mb-4">
                {/* Custom Pillar Icon: Compassionate */}
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  className="h-7 w-7"
                  aria-hidden="true"
                >
                  <path
                    d="M16 26.5C16 26.5 6.5 20.4 6.5 12.8C6.5 9.5 9.1 7 12.2 7C14.1 7 15.4 8 16 9.3C16.6 8 17.9 7 19.8 7C22.9 7 25.5 9.5 25.5 12.8C25.5 20.4 16 26.5 16 26.5Z"
                    stroke="#0F4A33"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12.5 15.5C13.5 16.7 14.7 17.3 16 17.3C17.3 17.3 18.5 16.7 19.5 15.5"
                    stroke="#B8892D"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <CardHeader>
                <CardTitle>Compassionate</CardTitle>
              </CardHeader>
              <CardDescription>
                We listen without rush or judgment. Every conversation is grounded in
                dignity, warmth, and clear language.
              </CardDescription>
            </Card>

            <Card hoverable={false}>
              <div className="w-12 h-12 rounded-2xl bg-sage-low border border-gold/30 flex items-center justify-center mb-4">
                {/* Custom Pillar Icon: Personalized */}
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  className="h-7 w-7"
                  aria-hidden="true"
                >
                  <circle
                    cx="16"
                    cy="16"
                    r="9.5"
                    stroke="#0F4A33"
                    strokeWidth="1.75"
                  />
                  <path
                    d="M16 10.5V21.5M16 15.5C16 12.5 19.8 11.5 21 11.5C21 14.5 18.8 16 16 16M16 18C16 15 12.2 14 11 14C11 17 13.2 18.5 16 18.5"
                    stroke="#B8892D"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <CardHeader>
                <CardTitle>Personalized</CardTitle>
              </CardHeader>
              <CardDescription>
                No two minds are alike. Your care plan is shaped around your biology,
                history, and personal goals.
              </CardDescription>
            </Card>

            <Card hoverable={false}>
              <div className="w-12 h-12 rounded-2xl bg-sage-low border border-gold/30 flex items-center justify-center mb-4">
                {/* Custom Pillar Icon: Excellence */}
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  className="h-7 w-7"
                  aria-hidden="true"
                >
                  <path
                    d="M16 5.5L24.5 9V15.5C24.5 21.2 20.8 25.3 16 26.8C11.2 25.3 7.5 21.2 7.5 15.5V9L16 5.5Z"
                    stroke="#0F4A33"
                    strokeWidth="1.75"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M16 11L17.4 14.1L20.8 14.5L18.3 16.8L19 20.2L16 18.5L13 20.2L13.7 16.8L11.2 14.5L14.6 14.1L16 11Z"
                    stroke="#B8892D"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <CardHeader>
                <CardTitle>Excellence</CardTitle>
              </CardHeader>
              <CardDescription>
                We combine evidence-based psychiatry with thoughtful follow-up and strict
                confidentiality.
              </CardDescription>
            </Card>
          </div>

          <LotusDivider className="my-12" />

          <Card hoverable={false} className="max-w-3xl mx-auto">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-sage flex items-center justify-center shrink-0">
                <Lock className="h-5 w-5 text-gold" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-[22px] text-forest-deep font-medium mb-2">
                  Privacy &amp; Confidentiality Charter
                </h2>
                <p className="text-[15px] text-ink-muted leading-relaxed">
                  Discretion is central to everything we do. This website does not collect your personal
                  or health details. Scheduling and messages happen in our secure patient portal, and all
                  clinical records are protected under strict confidentiality standards.
                </p>
              </div>
            </div>
          </Card>
        </Container>
      </section>

      {/* Visit Our Office — Google Map Location */}
      <section className="bg-cream py-16 md:py-24">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <SectionHeading
                eyebrow="Visit Our Office"
                title="Short Hills, New Jersey"
                description="In-person care in Short Hills and secure telehealth across New Jersey."
                className="mb-4"
              />

              <Card hoverable={false} className="bg-sage-low border-sage-border space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-[15px] text-ink-muted">
                    <div className="font-medium text-forest-deep">
                      {siteConfig.contact.addressLine1}
                    </div>
                    <div>{siteConfig.contact.addressLine2}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-[15px] text-ink-muted">
                    <div className="font-medium text-forest-deep">
                      Main Line:{" "}
                      <a
                        href={siteConfig.contact.phoneHref}
                        className="hover:text-gold transition-colors"
                      >
                        {siteConfig.contact.phoneDisplay}
                      </a>
                    </div>
                    <div className="text-[13px] mt-0.5">
                      Fax / Provider Referrals: {siteConfig.contact.faxDisplay}
                    </div>
                  </div>
                </div>
              </Card>

              <div className="flex flex-wrap gap-3">
                <Button href="/book-appointment" variant="primary">
                  Book an Appointment
                </Button>
                <Button
                  href="https://www.google.com/maps/search/?api=1&query=51+JFK+Parkway+Short+Hills+NJ+07078"
                  variant="secondary"
                >
                  Open in Google Maps
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl overflow-hidden border border-sage-border shadow-md bg-sage-low aspect-[16/10]">
                <iframe
                  title="Chinova Psychiatry & Wellness — 51 JFK Parkway, Short Hills, NJ 07078"
                  src="https://www.google.com/maps?q=51+JFK+Parkway,+Short+Hills,+NJ+07078&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
