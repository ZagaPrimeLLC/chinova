import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Card, Container, SectionHeading } from "@/components/ui";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach Chinova Psychiatry & Wellness in complete confidence by phone, WhatsApp, or secure message.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact | ${siteConfig.name}`,
    description:
      "Reach Chinova Psychiatry & Wellness in complete confidence by phone, WhatsApp, or secure message.",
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
          description="Have a question about our services, availability, or how to begin? Send a message or reach our intake line directly."
          as="h1"
          className="mb-12"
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
                  <MessageCircle className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-medium text-forest-deep">WhatsApp</div>
                    <a
                      href={siteConfig.contact.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-forest-deep transition-colors"
                    >
                      {siteConfig.contact.whatsappDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-medium text-forest-deep">Email</div>
                    <span>{siteConfig.contact.email}</span>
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

          <div className="lg:col-span-7">
            <ContactForm />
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
