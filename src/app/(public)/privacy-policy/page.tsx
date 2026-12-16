import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Card, Container, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Chinova Psychiatry & Wellness protects your privacy, counts website visits, and upholds confidentiality.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-cream py-16 md:py-24">
      <Container size="narrow">
        <SectionHeading
          eyebrow="Privacy & Confidentiality"
          title="Privacy Policy"
          description="Privacy and confidentiality are foundational to everything we do at Chinova Psychiatry & Wellness."
          as="h1"
          className="mb-10"
        />

        <div className="space-y-6 text-[15px] leading-[1.75] text-ink-muted">
          <Card hoverable={false}>
            <h2 className="font-serif text-[22px] text-forest-deep font-medium mb-3">
              1. Minimal Information Collection
            </h2>
            <p>
              This website does not collect your name, contact details or health
              information. Appointment requests and messages about your care are
              handled in our secure patient portal or by phone, not on this site.
            </p>
          </Card>

          <Card id="hipaa" hoverable={false}>
            <h2 className="font-serif text-[22px] text-forest-deep font-medium mb-3">
              2. Clinical Confidentiality
            </h2>
            <p>
              Once you become a patient, all clinical records and communications are
              protected in accordance with applicable medical privacy regulations and
              professional psychiatric confidentiality standards.
            </p>
          </Card>

          <Card hoverable={false}>
            <h2 className="font-serif text-[22px] text-forest-deep font-medium mb-3">
              3. Essential Cookies &amp; Zero Selling of Data
            </h2>
            <p>
              We use only essential session and security cookies needed for the site to
              function reliably. We never sell, rent, or share your personal information
              with third-party advertisers.
            </p>
            <p className="mt-3">
              To understand which pages help people find care, we count visits ourselves
              without cookies. We record the page, the website or campaign that sent you,
              your device type and approximate region, never your name or IP address. Choosing &quot;Essential Only&quot; on our cookie notice, or
              turning on Global Privacy Control in your browser, switches this off.
            </p>
          </Card>

          <Card hoverable={false}>
            <h2 className="font-serif text-[22px] text-forest-deep font-medium mb-3">
              4. Contact Regarding Privacy
            </h2>
            <p>
              Questions about this policy can be directed to{" "}
              <span className="font-medium text-forest-deep">{siteConfig.contact.email}</span>{" "}
              or by calling {siteConfig.contact.phoneDisplay}.
            </p>
          </Card>
        </div>
      </Container>
    </section>
  );
}
