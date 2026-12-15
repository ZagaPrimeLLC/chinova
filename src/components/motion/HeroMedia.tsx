import Image from "next/image";
import { loopFor } from "@/config/media";
import { MotionVideo } from "./MotionVideo";
import { Parallax } from "./Parallax";

/** Full-bleed hero background: a still that plays its loop and drifts on scroll. */
export function HeroMedia({ image, alt }: { image: string; alt: string }) {
  return (
    <Parallax className="absolute inset-0" strength={10} zoom>
      <MotionVideo
        video={loopFor(image)}
        poster={image}
        alt={alt}
        priority
        sizes="100vw"
        className="object-[72%_center] md:object-center"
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
    <div
      aria-hidden={alt ? undefined : true}
      className="absolute inset-y-0 right-0 w-full opacity-15 lg:w-[46%] lg:opacity-100"
    >
      <Parallax className="absolute inset-0" strength={8}>
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 46vw"
          className="object-cover object-center"
        />
      </Parallax>
      <div
        aria-hidden="true"
        className="absolute -inset-px hidden bg-gradient-to-r from-[#ECF1EC] via-[#ECF1EC]/55 to-transparent lg:block"
      />
    </div>
  );
}

/** Wide rounded photo band that drifts on scroll. */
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
    <Parallax
      strength={7}
      className={`relative w-full rounded-3xl border border-gold/30 bg-sage-low shadow-xl ${className ?? ""}`}
    >
      <Image
        src={image}
        alt={alt}
        fill
        sizes="(max-width: 1280px) 100vw, 1200px"
        className="object-cover object-center"
      />
    </Parallax>
  );
}
