import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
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
  SectionHeading,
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
      {/* Hero Section */}
      <section className="bg-sage/70 border-b border-sage-border py-14 md:py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Our Services"
                title="Everything you need, in one place"
                description="Psychiatric care and therapy under one roof in Short Hills, NJ and via secure telehealth across New Jersey—so your treatment and counseling work together."
                as="h1"
                className="mb-8"
              />
              <div className="flex flex-wrap gap-4">
                <Button href="/book-appointment" variant="primary" size="lg">
                  Book an Appointment
                </Button>
                <Button href="/conditions" variant="secondary" size="lg">
                  Conditions We Treat
                </Button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-gold/30 shadow-lg aspect-[4/3] bg-cream">
                <Image
                  src="/images/services-hero.jpg"
                  alt="Calm sunlit clinic lounge at Chinova Psychiatry & Wellness"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Services Grid */}
      <section className="bg-cream py-16 md:py-24">
        <Container>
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
                    <div className="relative h-52 bg-sage-low border-b border-sage">
                      <Image
                        src={service.imageUrl ?? "/images/services-hero.jpg"}
                        alt={service.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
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
