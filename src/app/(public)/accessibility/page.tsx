import type { Metadata } from "next";
import { Card, Container, SectionHeading } from "@/components/ui";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description:
    "Our commitment to an accessible website and practice for people with disabilities, and how to get help or report a barrier.",
  alternates: { canonical: "/accessibility" },
};

export default function AccessibilityPage() {
  const c = siteConfig.contact;
  return (
    <section className="bg-cream py-16 md:py-24">
      <Container size="narrow">
        <SectionHeading
          eyebrow="Access for Everyone"
          title="Accessibility Statement"
          description="Everyone deserves equal access to mental health care, starting with our website."
          as="h1"
          className="mb-10"
        />

        <div className="space-y-6 text-[15px] leading-[1.75] text-ink-muted">
          <Card hoverable={false}>
            <h2 className="font-serif text-[22px] text-forest-deep font-medium mb-3">Our standard</h2>
            <p>
              We aim for this website to conform to the Web Content Accessibility Guidelines (WCAG)
              2.1 Level AA. The site supports keyboard navigation and screen readers, uses
              descriptive labels on links and buttons, keeps text readable against its background,
              includes a &quot;skip to main content&quot; link, and works when you zoom in up to
              200%.
            </p>
          </Card>

          <Card hoverable={false}>
            <h2 className="font-serif text-[22px] text-forest-deep font-medium mb-3">In our practice</h2>
            <p>
              Telehealth visits are available across New Jersey for anyone who prefers not to
              travel to our Short Hills office. If you need help with mobility, an interpreter,
              including American Sign Language, large-print materials or another accommodation,
              tell us when you book and we will arrange it at no cost to you.
            </p>
          </Card>

          <Card hoverable={false}>
            <h2 className="font-serif text-[22px] text-forest-deep font-medium mb-3">Ongoing work</h2>
            <p>
              We test the site with automated tools and by hand whenever we change it. Some content
              from third parties, such as embedded maps or insurance portals, may not be fully
              accessible; we will help you get the same information another way.
            </p>
          </Card>

          <Card hoverable={false}>
            <h2 className="font-serif text-[22px] text-forest-deep font-medium mb-3">Need help or found a barrier?</h2>
            <p>
              Please tell us. Call{" "}
              <a className="font-medium text-forest-deep underline" href={c.phoneHref}>{c.phoneDisplay}</a>{" "}
              or email{" "}
              <a className="font-medium text-forest-deep underline" href={`mailto:${c.email}`}>{c.email}</a>.
              We will respond within two business days and help you book or get the information
              you need in the meantime.
            </p>
          </Card>
        </div>
      </Container>
    </section>
  );
}
