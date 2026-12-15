import type { Metadata } from "next";
import { Stagger } from "@/components/motion/Stagger";
import { HeaderAccent } from "@/components/motion/HeroMedia";
import Link from "next/link";
import { ArrowRight, BadgeCheck, CreditCard, IdCard, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Badge, Button, Card, Container, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Insurance & Payment",
  description:
    "Insurance plans accepted at Chinova Psychiatry & Wellness, including Medicare, NJ Medicaid and Horizon. Self-pay is also available. Call to verify your plan.",
  alternates: { canonical: "/insurance" },
  openGraph: {
    title: `Insurance & Payment | ${siteConfig.name}`,
    description:
      "Insurance plans accepted at Chinova, including Medicare, NJ Medicaid and Horizon. Self-pay is also available.",
    url: "/insurance",
    images: ["/opengraph-image.png"],
  },
};

const haveReady = [
  "Your insurance card, with the member ID and group number",
  "The full name and date of birth of the patient",
  "The name of the policy holder, if it is someone else",
];

export default function InsurancePage() {
  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden bg-sage/70 border-b border-sage-border pb-14 lg:py-20 lg:min-h-[460px] lg:flex lg:items-center">
        <HeaderAccent image="/images/page-insurance.webp" alt="A man hands his insurance card across the front desk" />
        <Container className="relative z-10 w-full pt-10 lg:pt-0">
          <Stagger immediate className="max-w-3xl lg:max-w-[52%]">
            <SectionHeading
              eyebrow="Insurance & Payment"
              title="Insurance plans we accept"
              description="We accept Medicare, NJ Medicaid and the commercial plans listed below. Self-pay is also available."
              as="h1"
              className="mb-7"
            />
            <div className="flex flex-col sm:flex-row gap-3">
              <Button href={siteConfig.contact.phoneHref} variant="primary" size="lg">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {siteConfig.contact.phoneDisplay}
              </Button>
              <Button href="/book-appointment" variant="secondary" size="lg">
                Book an Appointment
              </Button>
            </div>
          </Stagger>
        </Container>
      </section>

      {/* Accepted plans */}
      <section className="bg-cream py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              <h2 className="font-serif text-[26px] sm:text-[30px] text-forest-deep font-normal leading-snug mb-6">
                Accepted plans
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {siteConfig.acceptedInsurance.map((plan) => (
                  <li
                    key={plan}
                    className="flex items-center gap-3 rounded-2xl border border-sage bg-surface-card px-5 py-4 shadow-[0_10px_30px_-10px_rgba(15,74,51,0.06)]"
                  >
                    <BadgeCheck className="h-5 w-5 text-gold shrink-0" aria-hidden="true" />
                    <span className="text-[16px] font-medium text-forest-deep">{plan}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-2xl border border-gold/30 bg-gold/10 px-6 py-5">
                <p className="text-[15px] text-ink leading-relaxed">
                  <span className="font-semibold text-forest-deep">
                    Please verify your specific plan before scheduling.
                  </span>{" "}
                  Coverage depends on your individual plan. Call us at{" "}
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="font-medium text-forest-deep underline underline-offset-4 hover:text-gold transition-colors"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>{" "}
                  and we will help you check your coverage and benefits.
                </p>
              </div>
            </div>

            {/* Side column */}
            <aside className="lg:col-span-4 space-y-6">
              <Card hoverable={false} className="bg-sage-low border-sage-border">
                <div className="w-11 h-11 rounded-2xl bg-cream border border-gold/30 flex items-center justify-center mb-4">
                  <CreditCard className="h-5 w-5 text-gold" aria-hidden="true" />
                </div>
                <Badge variant="gold" className="mb-2">
                  Self-Pay Available
                </Badge>
                <h2 className="font-serif text-[22px] text-forest-deep font-normal leading-snug">
                  No insurance, or plan not listed?
                </h2>
                <p className="text-[14px] text-ink-muted leading-relaxed mt-2">
                  Call us. We can tell you whether your plan is accepted and walk you
                  through self-pay options.
                </p>
              </Card>

              <Card hoverable={false}>
                <div className="w-11 h-11 rounded-2xl bg-sage-low border border-sage-border flex items-center justify-center mb-4">
                  <IdCard className="h-5 w-5 text-gold" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-[22px] text-forest-deep font-normal leading-snug">
                  Have this ready when you call
                </h2>
                <ul className="mt-3 space-y-2.5 text-[14px] text-ink-muted leading-relaxed list-disc pl-5">
                  {haveReady.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Card>

              <Link
                href="/faq"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-forest-deep hover:text-gold transition-colors"
              >
                <span>Read insurance and payment FAQs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
