"use client";

import { useEffect, useRef } from "react";
import { withBasePath } from "@/lib/withBasePath";

type FeedWebmGraphicArtProps = {
  src: string;
  className?: string;
};

export function FeedWebmGraphicArt({ src, className }: FeedWebmGraphicArtProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.loop = true;
    video.load();
    void video.play().catch(() => {});
  }, [src]);

  return (
    <video
      ref={videoRef}
      className={className}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      aria-hidden
    >
      <source src={withBasePath(src)} type="video/webm" />
    </video>
  );
}