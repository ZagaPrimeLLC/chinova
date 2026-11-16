import type { Metadata } from "next";
import { Card, Container, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of use, educational disclaimers, and accessibility commitment for Chinova Psychiatry & Wellness.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="bg-cream py-16 md:py-24">
      <Container size="narrow">
        <SectionHeading
          eyebrow="Legal & Charter"
          title="Terms of Service"
          description="Please review these terms governing the use of the Chinova Psychiatry & Wellness website."
          as="h1"
          className="mb-10"
        />

        <div className="space-y-6 text-[15px] leading-[1.75] text-ink-muted">
          <Card hoverable={false}>
            <h2 className="font-serif text-[22px] text-forest-deep font-medium mb-3">
              1. Informational Purpose Only
            </h2>
            <p>
              [PLACEHOLDER — Review with legal counsel before launch.] Content on this
              website is provided for general educational purposes and does not
              constitute medical advice, psychiatric diagnosis, or a
              clinician–patient relationship. Submitting an inquiry or appointment
              request does not establish care until confirmed by our practice.
            </p>
          </Card>

          <Card hoverable={false}>
            <h2 className="font-serif text-[22px] text-forest-deep font-medium mb-3">
              2. Non-Emergency Outpatient Practice
            </h2>
            <p>
              Chinova Psychiatry &amp; Wellness is an outpatient clinic and does not
              provide emergency or crisis intervention services. If you are experiencing
              an emergency, call 911 or dial/text 988 immediately.
            </p>
          </Card>

          <Card id="accessibility" hoverable={false}>
            <h2 className="font-serif text-[22px] text-forest-deep font-medium mb-3">
              3. Accessibility Commitment
            </h2>
            <p>
              We strive to meet WCAG AA accessibility standards across desktop, tablet,
              and mobile devices, including full keyboard navigation and clear contrast.
            </p>
          </Card>
        </div>
      </Container>
    </section>
  );
}
