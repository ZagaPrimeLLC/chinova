"use client";

import { useSyncExternalStore } from "react";
import { CalendarDays, Clock, MapPin, Phone } from "lucide-react";
import type { PracticeEvent } from "@/content/events";
import { siteConfig } from "@/config/site";
import { Badge, Button, Card } from "@/components/ui";

const HOUR_MS = 3_600_000;
// Events without an end time are treated as lasting three hours.
const DEFAULT_LENGTH_MS = 3 * HOUR_MS;
const TIME_ZONE = "America/New_York";

const dayFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: TIME_ZONE,
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
});
const timeFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: TIME_ZONE,
  hour: "numeric",
  minute: "2-digit",
});
const monthFormat = new Intl.DateTimeFormat("en-US", { timeZone: TIME_ZONE, month: "short" });
const dateFormat = new Intl.DateTimeFormat("en-US", { timeZone: TIME_ZONE, day: "numeric" });

function subscribe() {
  return () => {};
}

function currentHour() {
  return Math.floor(Date.now() / HOUR_MS);
}

function endTime(event: PracticeEvent) {
  return event.endsAt
    ? Date.parse(event.endsAt)
    : Date.parse(event.startsAt) + DEFAULT_LENGTH_MS;
}

function timeRange(event: PracticeEvent) {
  const start = timeFormat.format(new Date(event.startsAt));
  if (!event.endsAt) return `${start} ET`;
  return `${start} to ${timeFormat.format(new Date(event.endsAt))} ET`;
}

/**
 * The page is prerendered, so "upcoming" is worked out in the browser with the
 * visitor's clock. `renderedHour` is the hour the page was built and is only
 * used for the first paint.
 */
export function EventsList({
  events,
  renderedHour,
}: {
  events: PracticeEvent[];
  renderedHour: number;
}) {
  const hour = useSyncExternalStore(subscribe, currentHour, () => renderedHour);
  const now = hour * HOUR_MS;

  const upcoming = events
    .filter((event) => endTime(event) >= now)
    .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
  const past = events
    .filter((event) => endTime(event) < now)
    .sort((a, b) => Date.parse(b.startsAt) - Date.parse(a.startsAt))
    .slice(0, 6);

  return (
    <div className="space-y-14">
      <div>
        <h2 className="font-serif text-[26px] sm:text-[30px] text-forest-deep font-normal leading-snug mb-6">
          Upcoming events
        </h2>

        {upcoming.length === 0 ? (
          <Card hoverable={false} className="max-w-2xl">
            <div className="w-11 h-11 rounded-2xl bg-sage-low border border-sage-border flex items-center justify-center mb-4">
              <CalendarDays className="h-5 w-5 text-gold" aria-hidden="true" />
            </div>
            <h3 className="font-serif text-[22px] text-forest-deep font-medium leading-snug">
              No events are scheduled right now
            </h3>
            <p className="text-[15px] text-ink-muted leading-relaxed mt-2">
              New dates will be posted on this page. If you have a question about an
              event, call us at{" "}
              <a
                href={siteConfig.contact.phoneHref}
                className="font-medium text-forest-deep underline underline-offset-4 hover:text-gold transition-colors"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
              .
            </p>
          </Card>
        ) : (
          <ul className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {upcoming.map((event) => {
              const start = new Date(event.startsAt);
              return (
                <li key={event.slug}>
                  <Card padding="none" className="h-full flex overflow-hidden">
                    <div className="shrink-0 w-24 bg-forest text-cream flex flex-col items-center justify-center px-3 py-6">
                      <span className="text-[12px] uppercase tracking-[0.18em] text-gold-soft font-semibold">
                        {monthFormat.format(start)}
                      </span>
                      <span className="font-serif text-[36px] leading-none mt-1">
                        {dateFormat.format(start)}
                      </span>
                    </div>
                    <div className="p-6 sm:p-7 flex flex-col gap-3 min-w-0">
                      <Badge variant="gold" className="self-start">
                        {event.format}
                      </Badge>
                      <h3 className="font-serif text-[22px] text-forest-deep font-medium leading-snug">
                        {event.title}
                      </h3>
                      <p className="text-[14px] text-ink-muted leading-relaxed">
                        {event.summary}
                      </p>
                      <dl className="space-y-1.5 text-[14px] text-ink-muted">
                        <div className="flex items-start gap-2.5">
                          <dt className="sr-only">Date</dt>
                          <CalendarDays className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                          <dd>{dayFormat.format(start)}</dd>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <dt className="sr-only">Time</dt>
                          <Clock className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                          <dd>{timeRange(event)}</dd>
                        </div>
                        <div className="flex items-start gap-2.5">
                          <dt className="sr-only">Location</dt>
                          <MapPin className="h-4 w-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                          <dd>{event.location}</dd>
                        </div>
                      </dl>
                      <div className="pt-2 mt-auto">
                        {event.registrationUrl ? (
                          <Button
                            href={event.registrationUrl}
                            variant="primary"
                            size="md"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Register
                          </Button>
                        ) : (
                          <Button href={siteConfig.contact.phoneHref} variant="secondary" size="md">
                            <Phone className="h-4 w-4" aria-hidden="true" />
                            Call to register
                          </Button>
                        )}
                      </div>
                    </div>
                  </Card>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {past.length > 0 && (
        <div>
          <h2 className="font-serif text-[22px] sm:text-[24px] text-forest-deep font-normal leading-snug mb-4">
            Past events
          </h2>
          <ul className="divide-y divide-sage border-y border-sage max-w-3xl">
            {past.map((event) => (
              <li
                key={event.slug}
                className="py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
              >
                <span className="text-[15px] font-medium text-forest-deep">{event.title}</span>
                <span className="text-[13px] text-ink-muted shrink-0">
                  {dayFormat.format(new Date(event.startsAt))}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
