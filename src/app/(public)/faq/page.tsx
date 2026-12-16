import type { Metadata } from "next";
import { Stagger } from "@/components/motion/Stagger";
import { HeaderAccent } from "@/components/motion/HeroMedia";
import { HelpCircle, Mail, Phone, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getCachedFaqs } from "@/lib/db/cached";
import {
  Accordion,
  Badge,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Container,
  SectionHeading,
} from "@/components/ui";
import { JsonLd } from "@/components/shared/JsonLd";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about appointments, accepted insurance, telehealth, privacy, and urgent care at Chinova Psychiatry & Wellness.",
  alternates: { canonical: "/faq" },
  openGraph: {
    title: `FAQ | ${siteConfig.name}`,
    description:
      "Answers to common questions about appointments, accepted insurance, telehealth, privacy, and urgent care at Chinova.",
    url: "/faq",
  },
};

export default async function FaqPage() {
  const faqs = await getCachedFaqs();

  const grouped = faqs.reduce<Record<string, typeof faqs>>((acc, item) => {
    const group = acc[item.category] ?? [];
    group.push(item);
    acc[item.category] = group;
    return acc;
  }, {});

  const categories = Object.keys(grouped);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      {faqs.length > 0 && <JsonLd data={faqSchema} />}

      {/* Hero Header */}
      <section className="relative overflow-hidden bg-sage/70 border-b border-sage-border pb-14 lg:py-20 lg:min-h-[460px] lg:flex lg:items-center">
        <HeaderAccent image="/images/page-faq.webp" alt="A woman takes notes at her kitchen table while asking questions on the phone" />
        <Container className="relative z-10 w-full pt-10 lg:pt-0">
          <Stagger immediate className="max-w-3xl lg:max-w-[52%]">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="Clarity before you begin"
              description="Straightforward answers about getting started within 7 days, accepted insurance plans, telehealth across New Jersey, and how we protect your privacy."
              as="h1"
              className="mb-8"
            />
            {categories.length > 0 && (
              <div className="flex flex-wrap gap-2.5">
                {categories.map((cat) => (
                  <a
                    key={cat}
                    href={`#${cat.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                    className="px-4 py-2 rounded-full bg-cream border border-sage-border text-[13px] font-medium text-forest-deep hover:border-gold transition-colors"
                  >
                    {cat}
                  </a>
                ))}
              </div>
            )}
          </Stagger>
        </Container>
      </section>

      {/* Main Content */}
      <section className="bg-cream py-16 md:py-24">
        <Container>
          {faqs.length === 0 ? (
            <Card hoverable={false} className="max-w-xl">
              <CardHeader>
                <CardTitle>FAQs Coming Soon</CardTitle>
                <CardDescription>
                  No published FAQs are available yet. Please reach out directly if you
                  have any questions.
                </CardDescription>
              </CardHeader>
              <Button href="/contact" variant="secondary">
                Contact Us
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left Sticky Support Card */}
              <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
                <Card hoverable={false} className="bg-sage-low border-sage-border space-y-5">
                  <div className="w-11 h-11 rounded-2xl bg-cream border border-gold/30 flex items-center justify-center">
                    <HelpCircle className="h-5 w-5 text-gold" aria-hidden="true" />
                  </div>
                  <div>
                    <Badge variant="gold" className="mb-2">
                      Accepting New Patients
                    </Badge>
                    <h2 className="font-serif text-[24px] text-forest-deep font-normal leading-snug">
                      Still have a question?
                    </h2>
                    <p className="text-[14px] text-ink-muted leading-relaxed mt-2">
                      Our team is happy to verify your insurance plan, discuss self-pay
                      options, or help schedule an appointment within 7 days.
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-sage-border text-[14px]">
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="flex items-center gap-2.5 text-forest-deep font-medium hover:text-gold transition-colors"
                    >
                      <Phone className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                      <span>{siteConfig.contact.phoneDisplay}</span>
                    </a>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="flex items-center gap-2.5 text-ink-muted hover:text-forest-deep transition-colors break-all"
                    >
                      <Mail className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                      <span>{siteConfig.contact.email}</span>
                    </a>
                  </div>

                  <div className="flex flex-col gap-2.5 pt-2">
                    <Button href="/book-appointment" variant="primary" size="md">
                      Book an Appointment
                    </Button>
                    <Button href="/contact" variant="secondary" size="md">
                      Office Details
                    </Button>
                  </div>

                  <div className="pt-3 border-t border-sage-border flex items-center gap-2 text-[12px] text-ink-muted">
                    <ShieldCheck className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                    <span>Confidential &amp; privacy-first handling</span>
                  </div>
                </Card>
              </aside>

              {/* Right Grouped Accordions */}
              <div className="lg:col-span-8 space-y-10">
                {Object.entries(grouped).map(([category, items]) => (
                  <Card
                    key={category}
                    id={category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                    hoverable={false}
                    className="bg-surface-card scroll-mt-28"
                  >
                    <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-sage">
                      <h2 className="font-serif text-[26px] text-forest-deep font-normal">
                        {category}
                      </h2>
                      <Badge variant="sage">{items.length}</Badge>
                    </div>
                    <Accordion
                      items={items.map((f) => ({
                        id: f.id,
                        question: f.question,
                        answer: f.answer,
                      }))}
                    />
                  </Card>
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
