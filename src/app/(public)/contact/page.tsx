import type { Metadata } from "next";
import { PhotoBand } from "@/components/motion/HeroMedia";
import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button, Card, Container, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Office address, phone and hours for Chinova Psychiatry & Wellness in Short Hills, New Jersey.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact | ${siteConfig.name}`,
    description:
      "Office address, phone and hours for Chinova Psychiatry & Wellness in Short Hills, New Jersey.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-cream py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Get in Touch"
          title="Reach out in complete confidence"
          description="Have a question about our services, availability, or how to begin? Call the office. For anything about your own care, use the patient portal."
          as="h1"
          className="mb-10"
        />

        <PhotoBand
          image="/images/page-contact.webp"
          alt="A tree-lined path leads to the entrance of a brick office building"
          className="mb-12 aspect-[3/2] sm:aspect-[2/1]"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <Card hoverable={false} className="bg-sage-low space-y-5">
              <h2 className="font-serif text-[22px] text-forest-deep font-medium">
                Practice Details
              </h2>

              <div className="space-y-4 text-[14px] text-ink-muted">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-medium text-forest-deep">Sanctuary Suites</div>
                    <div>{siteConfig.contact.addressLine1}</div>
                    <div>{siteConfig.contact.addressLine2}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-medium text-forest-deep">Main Line</div>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="hover:text-forest-deep transition-colors"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                    <div className="text-[13px] text-ink-muted mt-1">
                      Fax / Provider Referrals: {siteConfig.contact.faxDisplay}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="font-medium text-forest-deep">Email (general questions only)</div>
                    <a href={`mailto:${siteConfig.contact.email}`} className="break-all hover:text-forest-deep transition-colors">
                      {siteConfig.contact.email}
                    </a>
                    <div className="text-[13px] mt-1">Please do not email health or personal details.</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-sage-border">
                  <Clock className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-medium text-forest-deep">Practice Hours</div>
                    {siteConfig.hours.map((h) => (
                      <div key={h.label}>
                        {h.label}: {h.value}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <Card hoverable={false} className="space-y-4">
              <h2 className="font-serif text-[22px] text-forest-deep font-medium">
                Appointments and questions about your care
              </h2>
              <p className="text-[15px] leading-[1.75] text-ink-muted">
                To request a visit, reschedule, or send a message to your clinician, use our
                patient portal or call the office. We do not take patient messages through this
                website.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button href="/book-appointment" variant="primary" size="lg">
                  Book an Appointment
                </Button>
                <Button href={siteConfig.contact.phoneHref} variant="secondary" size="lg">
                  Call {siteConfig.contact.phoneDisplay}
                </Button>
              </div>
            </Card>

            <Card hoverable={false} className="bg-sage-low space-y-3">
              <div className="flex items-center gap-2.5 font-serif text-[20px] text-forest-deep font-medium">
                <ShieldCheck className="h-5 w-5 text-gold" aria-hidden="true" />
                <h2>Providers and community partners</h2>
              </div>
              <p className="text-[14px] leading-[1.7] text-ink-muted">
                To refer a patient, call the office or fax {siteConfig.contact.faxDisplay}. Please
                do not send patient information by email. For partnerships, events and other
                general questions, email is fine.
              </p>
            </Card>

            <p className="text-[13px] text-ink-muted">{siteConfig.crisis.fullNotice}</p>
          </div>
        </div>
      </Container>
    </section>

      {/* Full-Width Office Map Section */}
      <section className="w-full border-t border-sage-border bg-sage-low">
        <div className="w-full h-[420px] sm:h-[500px] lg:h-[560px]">
          <iframe
            title="Chinova Psychiatry & Wellness — 51 JFK Parkway, Short Hills, NJ 07078"
            src="https://www.google.com/maps?q=51+JFK+Parkway,+Short+Hills,+NJ+07078&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
    </>
  );
}
