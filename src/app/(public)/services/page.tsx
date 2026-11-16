import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, HeartHandshake, Sparkles, Sprout, Sun } from "lucide-react";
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
    "Explore psychiatric evaluations, medication management, psychotherapy, and integrative wellness services at Chinova.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: `Services | ${siteConfig.name}`,
    description:
      "Explore psychiatric evaluations, medication management, psychotherapy, and integrative wellness services at Chinova.",
    url: "/services",
  },
};

function ServiceIcon({ name }: { name: string }) {
  const cls = "h-6 w-6 text-gold";
  switch (name) {
    case "compass":
      return <Compass className={cls} aria-hidden="true" />;
    case "heart-handshake":
      return <HeartHandshake className={cls} aria-hidden="true" />;
    case "sprout":
      return <Sprout className={cls} aria-hidden="true" />;
    case "sun":
      return <Sun className={cls} aria-hidden="true" />;
    default:
      return <Sparkles className={cls} aria-hidden="true" />;
  }
}

export default async function ServicesPage() {
  const services = await getCachedServices();

  return (
    <section className="bg-cream py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Clinical Services"
          title="Care shaped around your needs"
          description="Unhurried psychiatric and therapeutic support available both in-person and via secure telepsychiatry."
          as="h1"
          className="mb-14"
        />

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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {services.map((service) => (
              <Card key={service.id} className="flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-full bg-cream border border-sage flex items-center justify-center mb-5">
                    <ServiceIcon name={service.icon} />
                  </div>
                  <CardHeader>
                    <CardTitle>{service.title}</CardTitle>
                  </CardHeader>
                  <CardDescription className="mb-6">
                    {service.shortDescription}
                  </CardDescription>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-sage">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-forest-deep hover:text-gold transition-colors"
                  >
                    <span>View full details</span>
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
  );
}
