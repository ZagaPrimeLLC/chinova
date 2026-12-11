import type { Metadata } from "next";
import { CalendarCheck, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getCachedServices, getCachedTeamMembers } from "@/lib/db/cached";
import { Card, Container, SectionHeading } from "@/components/ui";
import { BookAppointmentForm } from "@/components/forms/BookAppointmentForm";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Request a confidential in-person or online psychiatric consultation with Chinova Psychiatry & Wellness.",
  alternates: { canonical: "/book-appointment" },
  openGraph: {
    title: `Book an Appointment | ${siteConfig.name}`,
    description:
      "Request a confidential in-person or online psychiatric consultation with Chinova Psychiatry & Wellness.",
    url: "/book-appointment",
  },
};

export default async function BookAppointmentPage() {
  const [services, allClinicians] = await Promise.all([
    getCachedServices(),
    getCachedTeamMembers(),
  ]);

  const clinicians = allClinicians.filter(
    (c) => c.slug !== "licensed-clinical-social-worker"
  );

  return (
    <section className="bg-cream py-14 md:py-20">
      <Container>
        <SectionHeading
          eyebrow="Confidential Intake"
          title="Book an appointment"
          description="Share your preferences in three brief steps. Our intake coordinator will follow up privately to confirm your consultation."
          as="h1"
          className="mb-10"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8">
            <BookAppointmentForm services={services} clinicians={clinicians} />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <Card hoverable={false} className="bg-sage-low space-y-4">
              <div className="flex items-center gap-2.5 text-forest-deep font-serif text-[20px] font-medium">
                <CalendarCheck className="h-5 w-5 text-gold" aria-hidden="true" />
                <span>What Happens Next</span>
              </div>
              <ol className="space-y-3 text-[14px] text-ink-muted list-decimal list-inside">
                <li>Our intake coordinator reviews your request discreetly.</li>
                <li>We reach out via your preferred method to confirm a time.</li>
                <li>You receive private onboarding details prior to your visit.</li>
              </ol>
              <div className="pt-3 border-t border-sage-border flex items-center gap-2 text-[12px] text-ink-muted">
                <ShieldCheck className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                <span>Your inquiry is never shared with third parties.</span>
              </div>
            </Card>
          </aside>
        </div>
      </Container>
    </section>
  );
}
