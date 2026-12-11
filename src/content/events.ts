/**
 * Events shown on /events.
 *
 * Add one object per event. Events move from "Upcoming" to "Past events" on
 * their own once they are over, so nothing has to be removed by hand.
 */

export interface PracticeEvent {
  /** Short unique id, lowercase with hyphens. */
  slug: string;
  title: string;
  /** Start as an ISO date and time with offset, e.g. "2027-01-21T18:00:00-05:00". */
  startsAt: string;
  /** Optional end, same format as startsAt. */
  endsAt?: string;
  format: "In person" | "Online" | "In person and online";
  /** Venue and town, or the platform for online events. */
  location: string;
  /** One or two sentences on what the event covers and who it is for. */
  summary: string;
  /** Optional sign up link. Without it the card asks people to call. */
  registrationUrl?: string;
}

export const practiceEvents: PracticeEvent[] = [];
