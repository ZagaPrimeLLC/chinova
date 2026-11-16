import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getCachedFaqs } from "@/lib/db/cached";
import {
  Accordion,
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
    "Answers to common questions about appointments, privacy, telepsychiatry, and urgent care at Chinova Psychiatry & Wellness.",
  alternates: { canonical: "/faq" },
  openGraph: {
    title: `FAQ | ${siteConfig.name}`,
    description:
      "Answers to common questions about appointments, privacy, telepsychiatry, and urgent care at Chinova.",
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
      <section className="bg-cream py-16 md:py-24">
        <Container size="narrow">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Clarity before you begin"
            description="Straightforward answers about appointments, privacy, and how our practice works."
            as="h1"
            className="mb-12"
          />

          {faqs.length === 0 ? (
            <Card hoverable={false}>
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
            <div className="space-y-10">
              {Object.entries(grouped).map(([category, items]) => (
                <div key={category}>
                  <h2 className="font-serif text-[24px] text-forest-deep font-normal mb-4">
                    {category}
                  </h2>
                  <Accordion
                    items={items.map((f) => ({
                      id: f.id,
                      question: f.question,
                      answer: f.answer,
                    }))}
                  />
                </div>
              ))}
            </div>
          )}

          <Card hoverable={false} className="mt-14 bg-sage-low flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-[20px] text-forest-deep font-medium">
                Still have a question?
              </h2>
              <p className="text-[14px] text-ink-muted mt-1">
                Our intake team is happy to answer questions in complete confidence.
              </p>
            </div>
            <Button href="/contact" variant="primary" size="md">
              Send a Message
            </Button>
          </Card>
        </Container>
      </section>
    </>
  );
}
