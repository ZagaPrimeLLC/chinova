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
