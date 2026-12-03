"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import {
  BulletinImageHeader,
  type BulletinAccentColor,
} from "@/components/BulletinImageHeader";
import { BulletinUploadCredit } from "@/components/BulletinUploadCredit";
import { withBasePath } from "@/lib/withBasePath";
import styles from "./BulletinImageCarousel.module.css";

type CarouselSlide = {
  src: string;
  alt: string;
  width: number;
  height: number;
  imageClassName?: string;
  media?: "image" | "video";
  poster?: string;
};

function CarouselSlideMedia({
  slide,
  priority,
}: {
  slide: CarouselSlide;
  priority?: boolean;
}) {
  const mediaClass = [
    slide.media === "video" ? styles.carouselVideo : styles.carouselImage,
    slide.imageClassName,
  ]
    .filter(Boolean)
    .join(" ");

  if (slide.media === "video") {
    return (
      <video
        className={mediaClass}
        width={slide.width}
        height={slide.height}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={slide.poster ? withBasePath(slide.poster) : undefined}
        aria-label={slide.alt}
      >
        <source src={withBasePath(slide.src)} type="video/mp4" />
      </video>
    );
  }

  return (
    <Image
      src={withBasePath(slide.src)}
      alt={slide.alt}
      width={slide.width}
      height={slide.height}
      className={mediaClass}
      draggable={false}
      priority={priority}
    />
  );
}

type BulletinImageCarouselProps = {
  className?: string;
  label: string;
  accent: BulletinAccentColor;
  yearItalic?: boolean;
  stageClassName?: string;
  slides: CarouselSlide[];
  caption: React.ReactNode;
  uploadedBy?: string;
};

export function BulletinImageCarousel({
  className,
  label,
  accent,
  yearItalic,
  stageClassName,
  slides,
  caption,
  uploadedBy,
}: BulletinImageCarouselProps) {
  const [index, setIndex] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [outgoing, setOutgoing] = useState(0);
  const [incoming, setIncoming] = useState(0);

  const slideCount = slides.length;
  const current = slides[index]!;

  const advance = useCallback(() => {
    if (animating || slideCount < 2) return;

    const next = (index + 1) % slideCount;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setIndex(next);
      return;
    }

    setOutgoing(index);
    setIncoming(next);
    setAnimating(true);
  }, [animating, index, slideCount]);

  const onAnimationEnd = useCallback(() => {
    if (!animating) return;
    setIndex(incoming);
    setAnimating(false);
  }, [animating, incoming]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      advance();
    }
  };

  const stageClass = animating
    ? styles.carouselStageAnimating
    : styles.carouselStageIdle;

  return (
    <article
      className={[styles.card, className].filter(Boolean).join(" ")}
      data-bulletin-image-card
    >
      <BulletinImageHeader
        label={label}
        accent={accent}
        yearItalic={yearItalic}
      />
      <figure
        className={styles.carouselViewport}
        data-image-frame
        role="button"
        tabIndex={0}
        aria-label={`${label} images, ${index + 1} of ${slideCount}. Click for next.`}
        onClick={advance}
        onKeyDown={onKeyDown}
      >
        <div
          className={[styles.carouselStage, stageClass, stageClassName]
            .filter(Boolean)
            .join(" ")}
        >
          {animating ? (
            <>
              <div
                className={[styles.carouselSlide, styles.carouselSlideOutgoing].join(
                  " ",
                )}
              >
                <CarouselSlideMedia slide={slides[outgoing]!} />
              </div>
              <div
                className={[styles.carouselSlide, styles.carouselSlideIncoming].join(
                  " ",
                )}
                onAnimationEnd={onAnimationEnd}
              >
                <CarouselSlideMedia slide={slides[incoming]!} />
              </div>
            </>
          ) : (
            <div className={[styles.carouselSlide, styles.carouselSlideActive].join(" ")}>
              <CarouselSlideMedia slide={current} priority />
            </div>
          )}
        </div>
      </figure>
      <p className={styles.carouselCounter} aria-live="polite">
        {index + 1} of {slideCount}
      </p>
      <p className={styles.caption}>{caption}</p>
      <BulletinUploadCredit seed={slides[0]!.src} name={uploadedBy} />
    </article>
  );
}