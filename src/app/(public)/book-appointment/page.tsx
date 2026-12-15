import type { Metadata } from "next";
import { PhotoBand } from "@/components/motion/HeroMedia";
import { CalendarCheck, LifeBuoy, Phone, ShieldCheck, UserRound } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getEffectiveSiteConfig } from "@/lib/db/cached";
import { Button, Card, Container, SectionHeading } from "@/components/ui";

const description =
  "Request a visit with Chinova Psychiatry & Wellness through our secure patient portal, or call the office.";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description,
  alternates: { canonical: "/book-appointment" },
  openGraph: {
    title: `Book an Appointment | ${siteConfig.name}`,
    description,
    url: "/book-appointment",
  },
};

/**
 * Scheduling happens in the clinic's patient portal, never on this website.
 * This page only links out to it, so no patient details pass through the site.
 */
export default async function BookAppointmentPage() {
  const { phoneHref, phoneDisplay } = await getEffectiveSiteConfig();
  const { requestUrl, portalUrl } = siteConfig.booking;
  const online = Boolean(requestUrl);

  return (
    <section className="bg-cream py-14 md:py-20">
      <Container>
        <SectionHeading
          eyebrow="Getting Started"
          title="Book an appointment"
          description={
            online
              ? "Scheduling happens in our secure patient portal. Choose the option that fits you, or call the office and we will help."
              : "Call the office and we will find a time that works for you. Online scheduling through our secure patient portal is coming soon."
          }
          as="h1"
          className="mb-10"
        />

        <PhotoBand
          image="/images/page-book.webp"
          alt="A man smiles while on the phone at home, a calendar open on the table"
          className="mb-10 hidden aspect-[5/2] md:block lg:aspect-[3/1]"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card hoverable={false} className="space-y-4">
              <div className="flex items-center gap-2.5 font-serif text-[22px] text-forest-deep font-medium">
                <CalendarCheck className="h-5 w-5 text-gold" aria-hidden="true" />
                <h2>New patients</h2>
              </div>
              <p className="text-[14px] leading-[1.7] text-ink-muted">
                {online
                  ? "Request your first visit in our patient portal. It opens in a new tab and takes a few minutes."
                  : "Call us to request your first visit. We will check your insurance and offer you a time."}
              </p>
              {online ? (
                <Button
                  href={requestUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  data-track="ehr_book_click"
                >
                  Request an Appointment
                </Button>
              ) : (
                <Button href={phoneHref} variant="primary" size="lg" className="w-full">
                  Call {phoneDisplay}
                </Button>
              )}
            </Card>

            <Card hoverable={false} className="space-y-4">
              <div className="flex items-center gap-2.5 font-serif text-[22px] text-forest-deep font-medium">
                <UserRound className="h-5 w-5 text-gold" aria-hidden="true" />
                <h2>Returning patients</h2>
              </div>
              <p className="text-[14px] leading-[1.7] text-ink-muted">
                {portalUrl
                  ? "Sign in to the patient portal to book a follow-up, message your clinician or fill in forms."
                  : "Call us to book a follow-up visit or to leave a message for your clinician."}
              </p>
              {portalUrl ? (
                <Button
                  href={portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="lg"
                  className="w-full"
                  data-track="ehr_portal_click"
                >
                  Patient Portal
                </Button>
              ) : (
                <Button href={phoneHref} variant="secondary" size="lg" className="w-full">
                  Call {phoneDisplay}
                </Button>
              )}
            </Card>

            {online && (
              <Card hoverable={false} className="sm:col-span-2 bg-sage-low flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3 text-[14px] text-ink-muted">
                  <Phone className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <p>
                    <span className="block font-medium text-forest-deep">Prefer to talk to someone?</span>
                    Call the office and we will book the visit with you.
                  </p>
                </div>
                <Button href={phoneHref} variant="secondary" size="md" className="shrink-0">
                  {phoneDisplay}
                </Button>
              </Card>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <Card hoverable={false} className="bg-sage-low space-y-4">
              <div className="flex items-center gap-2.5 text-forest-deep font-serif text-[20px] font-medium">
                <ShieldCheck className="h-5 w-5 text-gold" aria-hidden="true" />
                <span>Your privacy</span>
              </div>
              <p className="text-[14px] leading-[1.7] text-ink-muted">
                This website does not collect your name, contact details or health information.
                Everything about your care is handled in our patient portal or by phone.
              </p>
              <div className="pt-3 border-t border-sage-border space-y-2 text-[13px] text-ink-muted">
                {siteConfig.hours.map((h) => (
                  <div key={h.label}>
                    <span className="font-medium text-forest-deep">{h.label}:</span> {h.value}
                  </div>
                ))}
              </div>
            </Card>

            <Card hoverable={false} className="space-y-2">
              <div className="flex items-center gap-2.5 text-forest-deep font-serif text-[18px] font-medium">
                <LifeBuoy className="h-5 w-5 text-gold" aria-hidden="true" />
                <span>In a crisis</span>
              </div>
              <p className="text-[14px] leading-[1.7] text-ink-muted">{siteConfig.crisis.fullNotice}</p>
            </Card>
          </aside>
        </div>
      </Container>
    </section>
  );
}
