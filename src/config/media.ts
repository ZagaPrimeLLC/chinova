/**
 * Video loops that go with a still image. Services and articles keep their
 * image path in the database; this map adds motion without a schema change.
 */
const LOOPS: Record<string, string> = {
  "/images/home-hero.webp": "/media/home-hero.mp4",
  "/images/home-story-matters.webp": "/media/home-story-matters.mp4",
  "/images/about-hero.webp": "/media/about-hero.mp4",
  "/images/services-hero.webp": "/media/services-hero.mp4",
  "/images/conditions-hero.webp": "/media/conditions-hero.mp4",
  "/images/blog-hero.webp": "/media/blog-hero.mp4",
  "/images/page-faq.webp": "/media/page-faq.mp4",
  "/images/page-events.webp": "/media/page-events.mp4",
  "/images/page-contact.webp": "/media/page-contact.mp4",
  "/images/service-evaluation.jpg": "/media/service-evaluation.mp4",
  "/images/service-medication.jpg": "/media/service-medication.mp4",
  "/images/service-therapy.jpg": "/media/service-therapy.mp4",
  "/images/service-telehealth.jpg": "/media/service-telehealth.mp4",
  "/images/service-coordinated.jpg": "/media/service-coordinated.mp4",
};

export function loopFor(image: string | null | undefined): string | null {
  return image ? (LOOPS[image] ?? null) : null;
}

/** Used when a service or article has no image of its own. */
export const FALLBACK_IMAGE = "/images/article-fallback.webp";

/**
 * Where the subject sits in each picture ("x y"). Wide sections crop the
 * picture, and this keeps faces in frame.
 */
const FOCUS: Record<string, string> = {
  "/images/home-hero.webp": "72% 12%",
  "/images/home-story-matters.webp": "40% 0%",
  "/images/about-hero.webp": "75% 4%",
  "/images/services-hero.webp": "85% 6%",
  "/images/conditions-hero.webp": "62% 0%",
  "/images/blog-hero.webp": "85% 4%",
  "/images/page-faq.webp": "45% 0%",
  "/images/page-insurance.webp": "45% 0%",
  "/images/page-events.webp": "50% 20%",
  "/images/page-contact.webp": "60% 55%",
  "/images/page-book.webp": "50% 8%",
};

export function focusFor(image: string | null | undefined): string {
  return (image && FOCUS[image]) || "50% 15%";
}
