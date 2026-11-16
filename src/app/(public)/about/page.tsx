import type { Metadata } from "next";
import Image from "next/image";
import { Lock, ShieldCheck, Sprout, HeartHandshake } from "lucide-react";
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
      <section className="bg-cream py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Our Practice"
                title="A quiet sanctuary for thoughtful psychiatric care."
                description="Chinova was founded on a simple conviction: mental healthcare should feel calm, unhurried, and deeply respectful of the person seeking support."
                as="h1"
                className="mb-6"
              />
              <p className="text-[16px] text-ink-muted leading-[1.75] mb-6">
                Whether you are navigating persistent anxiety, mood shifts,
                burnout, or a major life transition, we take the time to understand your
                whole context—not just a checklist of symptoms.
              </p>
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
              <div className="relative rounded-3xl overflow-hidden border border-gold/30 shadow-lg aspect-[4/3] bg-sage">
                <Image
                  src="/images/sanctuary-hero.png"
                  alt="Calm, sunlit interior at Chinova Psychiatry & Wellness"
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-sage py-16 md:py-24 border-y border-sage-border">
        <Container>
          <SectionHeading
            eyebrow="Our Pillars"
            title="Compassionate · Personalized · Excellence"
            align="center"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              {
                icon: HeartHandshake,
                title: "Compassionate",
                body: "We listen without rush or judgment. Every conversation is grounded in dignity, warmth, and clear language.",
              },
              {
                icon: Sprout,
                title: "Personalized",
                body: "No two minds are alike. Your care plan is shaped around your biology, history, and personal goals.",
              },
              {
                icon: ShieldCheck,
                title: "Excellence",
                body: "We combine evidence-based psychiatry with thoughtful follow-up and strict confidentiality.",
              },
            ].map((item) => (
              <Card key={item.title} hoverable={false}>
                <div className="w-11 h-11 rounded-full bg-sage flex items-center justify-center mb-4">
                  <item.icon className="h-5 w-5 text-gold" aria-hidden="true" />
                </div>
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardDescription>{item.body}</CardDescription>
              </Card>
            ))}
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
                  Discretion is central to everything we do. Our online forms collect only
                  the minimal contact information needed to coordinate your visit, and all
                  clinical records are protected under strict confidentiality standards.
                </p>
              </div>
            </div>
          </Card>
        </Container>
      </section>
    </>
  );
}
