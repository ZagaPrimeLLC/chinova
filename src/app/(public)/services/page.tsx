import type { Metadata } from "next";
import { FALLBACK_IMAGE, loopFor } from "@/config/media";
import { MotionVideo } from "@/components/motion/MotionVideo";
import { Stagger } from "@/components/motion/Stagger";
import { HeroMedia } from "@/components/motion/HeroMedia";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getCachedServices } from "@/lib/db/cached";
import {
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Container,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore psychiatric evaluations, medication management, therapy and counseling, telehealth, and coordinated care at Chinova.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: `Services | ${siteConfig.name}`,
    description:
      "Explore psychiatric evaluations, medication management, therapy and counseling, telehealth, and coordinated care at Chinova.",
    url: "/services",
  },
};

export default async function ServicesPage() {
  const services = await getCachedServices();

  return (
    <>
      {/* Full-Bleed Photo Hero */}
      <section className="relative w-full min-h-[480px] sm:min-h-[560px] lg:min-h-[640px] flex items-end md:items-center bg-forest-deep text-cream overflow-hidden pt-64 pb-14 md:py-20">
        <HeroMedia
          image="/images/services-hero.webp"
          alt="A young man listens and nods during a conversation with his clinician"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest-deep from-35% via-forest-deep/85 via-60% to-forest-deep/5 md:bg-gradient-to-r md:from-forest-deep/95 md:from-0% md:via-forest-deep/70 md:via-50% md:to-forest-deep/20"
        />
        <Container size="wide" className="relative z-10">
          <Stagger immediate delay={0.15} className="max-w-3xl">
            <p className="text-[12px] uppercase tracking-[0.2em] text-gold-soft font-semibold mb-3">
              Our Services
            </p>
            <h1 className="font-serif text-[36px] sm:text-[50px] text-cream font-normal leading-tight mb-5">
              Everything you need, in one place
            </h1>
            <p className="text-[16px] sm:text-[18px] text-cream/90 leading-[1.75] mb-8">
              Psychiatric care and therapy under one roof in Short Hills, NJ and via
              secure telehealth across New Jersey—so your treatment and counseling work
              together.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button href="/book-appointment" variant="cream" size="lg">
                Book an Appointment
              </Button>
              <Button
                href="/conditions"
                variant="secondary"
                size="lg"
                className="border-cream/40 text-cream hover:bg-cream hover:text-forest-deep"
              >
                Conditions We Treat
              </Button>
            </div>
          </Stagger>
        </Container>
      </section>

      {/* Services Grid */}
      <section className="bg-cream py-16 md:py-24">
        <Container size="wide">
          {services.length === 0 ? (
            <Card hoverable={false} className="max-w-xl">
              <CardHeader>
                <CardTitle>Services Directory Updating</CardTitle>
                <CardDescription>
                  No published services are listed yet. Please contact our team or request
                  an appointment to learn about available care.
                </CardDescription>
              </CardHeader>
              <Button href="/book-appointment" variant="primary">
                Book an Appointment
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {services.map((service) => (
                <Card
                  key={service.id}
                  padding="none"
                  className="overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[3/2] bg-sage-low border-b border-sage">
                      <MotionVideo
                        video={loopFor(service.imageUrl)}
                        poster={service.imageUrl ?? FALLBACK_IMAGE}
                        alt={service.title}
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>
                    <div className="p-6 pb-4">
                      <CardHeader>
                        <CardTitle>{service.title}</CardTitle>
                      </CardHeader>
                      <CardDescription>{service.shortDescription}</CardDescription>
                    </div>
                  </div>
                  <div className="px-6 py-4 flex items-center justify-between border-t border-sage bg-sage-low/40">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-[14px] font-medium text-forest-deep hover:text-gold transition-colors"
                    >
                      <span>View details</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Button href="/book-appointment" variant="secondary" size="sm">
                      Request Visit
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
