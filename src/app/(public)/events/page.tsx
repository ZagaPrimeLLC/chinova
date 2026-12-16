import type { Metadata } from "next";
import { Stagger } from "@/components/motion/Stagger";
import { HeaderAccent } from "@/components/motion/HeroMedia";
import { siteConfig } from "@/config/site";
import { practiceEvents, type PracticeEvent } from "@/content/events";
import { Container, SectionHeading } from "@/components/ui";
import { EventsList } from "@/components/events/EventsList";
import { JsonLd } from "@/components/shared/JsonLd";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Upcoming events from Chinova Psychiatry & Wellness in Short Hills, NJ and online.",
  alternates: { canonical: "/events" },
  openGraph: {
    title: `Events | ${siteConfig.name}`,
    description:
      "Upcoming events from Chinova Psychiatry & Wellness in Short Hills, NJ and online.",
    url: "/events",
    images: ["/opengraph-image.png"],
  },
};

const HOUR_MS = 3_600_000;

function hourNow() {
  return Math.floor(Date.now() / HOUR_MS);
}

function eventJsonLd(event: PracticeEvent, baseUrl: string) {
  const online = event.format === "Online";
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.summary,
    startDate: event.startsAt,
    ...(event.endsAt ? { endDate: event.endsAt } : {}),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: online
      ? "https://schema.org/OnlineEventAttendanceMode"
      : event.format === "In person"
        ? "https://schema.org/OfflineEventAttendanceMode"
        : "https://schema.org/MixedEventAttendanceMode",
    location: online
      ? { "@type": "VirtualLocation", url: event.registrationUrl ?? `${baseUrl}/events` }
      : { "@type": "Place", name: event.location, address: event.location },
    organizer: { "@type": "Organization", name: siteConfig.name, url: baseUrl },
  };
}

export default function EventsPage() {
  const renderedHour = hourNow();
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const scheduled = practiceEvents.filter(
    (event) => Date.parse(event.endsAt ?? event.startsAt) >= renderedHour * HOUR_MS
  );

  return (
    <>
      {scheduled.map((event) => (
        <JsonLd key={event.slug} data={eventJsonLd(event, baseUrl)} />
      ))}

      {/* Header */}
      <section className="relative overflow-hidden bg-sage/70 border-b border-sage-border pb-14 lg:py-20 lg:min-h-[460px] lg:flex lg:items-center">
        <HeaderAccent image="/images/page-events.webp" alt="A small community group sits in a circle, listening and smiling" />
        <Container className="relative z-10 w-full pt-10 lg:pt-0">
          <Stagger immediate className="max-w-3xl lg:max-w-[52%]">
            <SectionHeading
              eyebrow="Events"
              title="Events at Chinova"
              description="Events hosted by Chinova Psychiatry & Wellness, in Short Hills and online, are listed here."
              as="h1"
            />
          </Stagger>
        </Container>
      </section>

      {/* Listing */}
      <section className="bg-cream py-16 md:py-24">
        <Container>
          <EventsList events={practiceEvents} renderedHour={renderedHour} />
        </Container>
      </section>
    </>
  );
}
