import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Card, Container, SectionHeading } from "@/components/ui";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Notice of Privacy Practices",
  description:
    "How Chinova Psychiatry & Wellness may use and disclose your health information, and your rights under HIPAA and New Jersey law.",
  alternates: { canonical: "/notice-of-privacy-practices" },
};

const EFFECTIVE_DATE = "December 12, 2026";

function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <Card id={id} hoverable={false}>
      <h2 className="font-serif text-[22px] text-forest-deep font-medium mb-3">{title}</h2>
      <div className="space-y-3">{children}</div>
    </Card>
  );
}

export default function NoticeOfPrivacyPracticesPage() {
  const c = siteConfig.contact;
  return (
    <section className="bg-cream py-16 md:py-24">
      <Container size="narrow">
        <SectionHeading
          eyebrow="Your Health Information"
          title="Notice of Privacy Practices"
          description="This notice describes how medical information about you may be used and disclosed and how you can get access to this information. Please review it carefully."
          as="h1"
          className="mb-4"
        />
        <p className="mb-10 text-[13px] text-ink-muted">Effective {EFFECTIVE_DATE}</p>

        <div className="space-y-6 text-[15px] leading-[1.75] text-ink-muted">
          <Section title="Our commitment">
            <p>
              {siteConfig.name} is required by law to keep your protected health information
              private, to give you this notice of our legal duties and privacy practices, to follow
              the notice currently in effect, and to tell you if a breach occurs that may have
              compromised the privacy or security of your information.
            </p>
          </Section>

          <Section title="Your rights">
            <p>When it comes to your health information, you have the right to:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong className="text-forest-deep">Get a copy of your records.</strong> Ask to see or get an electronic or paper copy of your medical record. We will usually respond within 30 days and may charge a reasonable, cost-based fee.</li>
              <li><strong className="text-forest-deep">Ask us to correct your record</strong> if you think it is incorrect or incomplete. We may say no, but we will tell you why in writing within 60 days.</li>
              <li><strong className="text-forest-deep">Request confidential communications</strong>, such as being contacted at a different phone number or address. We will say yes to all reasonable requests.</li>
              <li><strong className="text-forest-deep">Ask us to limit what we use or share.</strong> If you pay for a service in full out of pocket, you can ask us not to share that information with your health insurer, and we will agree unless the law requires us to share it.</li>
              <li><strong className="text-forest-deep">Get a list of those we have shared information with</strong> for up to six years before the date you ask, other than for treatment, payment, health care operations and certain other disclosures.</li>
              <li><strong className="text-forest-deep">Get a paper copy of this notice</strong> at any time, even if you agreed to receive it electronically.</li>
              <li><strong className="text-forest-deep">Choose someone to act for you</strong>, such as a legal guardian or someone with medical power of attorney.</li>
              <li><strong className="text-forest-deep">File a complaint</strong> if you feel your rights are violated (see below). We will not retaliate against you for filing a complaint.</li>
            </ul>
          </Section>

          <Section title="Your choices">
            <p>
              You can tell us whether to share information with family, close friends or others
              involved in your care, and whether to share it in a disaster relief situation. If you
              cannot tell us your preference, for example if you are unconscious, we may share
              information if we believe it is in your best interest, and may share it when needed to
              lessen a serious and imminent threat to health or safety.
            </p>
            <p>
              We never sell your information or use it for marketing without your written
              permission.
            </p>
          </Section>

          <Section title="How we use and share your information">
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong className="text-forest-deep">To treat you:</strong> for example, sharing information with your primary care doctor or a pharmacy filling your prescription.</li>
              <li><strong className="text-forest-deep">To run our practice:</strong> for example, scheduling, quality review and staff training.</li>
              <li><strong className="text-forest-deep">To bill for your services:</strong> for example, giving your health plan the information it needs to pay us.</li>
            </ul>
            <p>
              We may also share information when the law allows or requires it, including for
              public health and safety (such as reporting suspected abuse or neglect, or preventing
              a serious threat to someone&apos;s health or safety), health oversight activities,
              lawsuits and legal actions, law enforcement and court orders, workers&apos;
              compensation, coroners and medical examiners, and specialized government functions.
            </p>
          </Section>

          <Section id="special-protections" title="Extra protections for mental health information">
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong className="text-forest-deep">Psychotherapy notes</strong> kept separately by your clinician are not shared without your written authorization, except in the limited cases the law allows.</li>
              <li><strong className="text-forest-deep">Substance use disorder records</strong> covered by federal law (42 CFR Part 2) are shared only as that law permits.</li>
              <li><strong className="text-forest-deep">New Jersey law</strong> gives additional protection to mental health, HIV/AIDS and certain other sensitive records. Where New Jersey law is stricter than federal law, we follow New Jersey law.</li>
            </ul>
            <p>
              Any other use or disclosure requires your written authorization, which you may revoke
              in writing at any time.
            </p>
          </Section>

          <Section title="Changes to this notice">
            <p>
              We can change the terms of this notice, and the changes will apply to all information
              we have about you. The new notice will be available on request, in our office and on
              this website.
            </p>
          </Section>

          <Section id="complaints" title="Questions and complaints">
            <p>
              Contact our Privacy Officer at{" "}
              <a className="font-medium text-forest-deep underline" href={`mailto:${c.email}`}>{c.email}</a>,
              by phone at <a className="font-medium text-forest-deep underline" href={c.phoneHref}>{c.phoneDisplay}</a>,
              or by mail at {siteConfig.name}, {c.addressLine1}, {c.addressLine2}.
            </p>
            <p>
              You can also file a complaint with the U.S. Department of Health and Human Services
              Office for Civil Rights at 200 Independence Avenue S.W., Washington, D.C. 20201, by
              calling 1-877-696-6775, or online at{" "}
              <a className="font-medium text-forest-deep underline" href="https://www.hhs.gov/ocr/complaints/" target="_blank" rel="noopener noreferrer">hhs.gov/ocr/complaints</a>.
            </p>
          </Section>
        </div>
      </Container>
    </section>
  );
}
