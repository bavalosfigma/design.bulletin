"use client";

import { useEffect, useState } from "react";
import type { BulletinSlide } from "@/lib/bulletinSlide";
import { preloadBulletinSlides } from "@/lib/preloadBulletinSlides";

export function useLightboxSlidesReady(
  open: boolean,
  slides: BulletinSlide[],
): boolean {
  const [ready, setReady] = useState(false);
  const slideKey = slides.map((slide) => `${slide.media ?? "image"}:${slide.src}`).join("|");

  useEffect(() => {
    if (!open) {
      setReady(false);
      return;
    }

    let cancelled = false;
    setReady(false);

    void preloadBulletinSlides(slides).then(() => {
      if (!cancelled) {
        setReady(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [open, slideKey, slides]);

  return ready;
}