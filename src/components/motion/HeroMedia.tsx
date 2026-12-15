import Image from "next/image";
import { focusFor, loopFor } from "@/config/media";
import { MotionVideo } from "./MotionVideo";
import { Float, Parallax } from "./Parallax";

/** Full-bleed hero background: a still that plays its loop and drifts on scroll. */
export function HeroMedia({ image, alt }: { image: string; alt: string }) {
  return (
    <Parallax
      className="absolute inset-x-0 top-0 h-[62%] md:inset-0 md:h-auto"
      strength={6}
      atPageTop
    >
      <MotionVideo
        video={loopFor(image)}
        poster={image}
        alt={alt}
        priority
        sizes="100vw"
        focus={focusFor(image)}
      />
    </Parallax>
  );
}

/**
 * Photo for the plain page headers: fills the right side on desktop and sits
 * faintly behind the heading on phones.
 */
export function HeaderAccent({ image, alt }: { image: string; alt: string }) {
  return (
    <div className="absolute inset-y-0 right-0 w-full opacity-15 lg:w-[46%] lg:opacity-100">
      <Image
        src={image}
        alt={alt}
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 46vw"
        style={{ objectPosition: focusFor(image) }}
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute -inset-px hidden bg-gradient-to-r from-[#ECF1EC] via-[#ECF1EC]/40 via-25% to-transparent lg:block"
      />
    </div>
  );
}

/** Wide rounded photo that floats a little against the scroll, uncropped by motion. */
export function PhotoBand({
  image,
  alt,
  className,
}: {
  image: string;
  alt: string;
  className?: string;
}) {
  return (
    <Float
      className={`relative w-full overflow-hidden rounded-3xl border border-gold/30 bg-sage-low shadow-xl ${className ?? ""}`}
    >
      <Image
        src={image}
        alt={alt}
        fill
        sizes="(max-width: 1280px) 100vw, 1200px"
        style={{ objectPosition: focusFor(image) }}
        className="object-cover"
      />
    </Float>
  );
}
