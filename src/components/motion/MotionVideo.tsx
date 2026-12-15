"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Props = {
  /** Silent MP4 loop. When missing, only the still shows. */
  video?: string | null;
  /** Still image: shown first, and kept when video cannot or should not play. */
  poster: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  /** CSS object-position: the part of the picture to keep in view when cropped. */
  focus?: string;
};

function allowsVideo() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
    .connection;
  return !connection?.saveData;
}

/**
 * A still that becomes a quiet looping video while it is on screen.
 * Falls back to the still for reduced motion, data saver, load errors
 * and browsers that block autoplay.
 */
export function MotionVideo({
  video,
  poster,
  alt,
  priority,
  sizes = "100vw",
  className,
  focus,
}: Props) {
  const holder = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [source, setSource] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = holder.current;
    if (!el || !video || failed || !allowsVideo()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        const v = player.current;
        if (visible) {
          setSource(video);
          v?.play().catch(() => undefined);
        } else {
          v?.pause();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [video, failed]);

  useEffect(() => {
    const v = player.current;
    if (!source || !v) return;
    // React does not write the muted attribute; iOS Safari needs it set before autoplay.
    v.muted = true;
    v.defaultMuted = true;
    v.play().catch(() => undefined);
  }, [source]);

  return (
    <div ref={holder} className="absolute inset-0">
      <Image
        src={poster}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        style={focus ? { objectPosition: focus } : undefined}
        className={cn("object-cover object-center", className)}
      />
      {source && !failed && (
        <video
          ref={player}
          src={source}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
          onPlaying={() => setPlaying(true)}
          onError={() => setFailed(true)}
          style={focus ? { objectPosition: focus } : undefined}
          className={cn(
            "absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000",
            playing ? "opacity-100" : "opacity-0",
            className
          )}
        />
      )}
    </div>
  );
}
