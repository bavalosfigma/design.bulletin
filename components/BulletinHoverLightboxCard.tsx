"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import {
  BulletinImageHeader,
  type BulletinAccentColor,
} from "@/components/BulletinImageHeader";
import { BulletinUploadCredit } from "@/components/BulletinUploadCredit";
import { MediaLightbox } from "@/components/MediaLightbox";
import type { BulletinSlide } from "@/lib/bulletinSlide";
import { withBasePath } from "@/lib/withBasePath";
import cardStyles from "./BulletinImageCard.module.css";
import styles from "./BulletinHoverLightboxCard.module.css";

type BulletinHoverLightboxCardProps = {
  className?: string;
  label: string;
  accent: BulletinAccentColor;
  yearItalic?: boolean;
  stageClassName?: string;
  slides: BulletinSlide[];
  caption: React.ReactNode;
  uploadedBy?: string;
};

function SlideMedia({ slide, priority }: { slide: BulletinSlide; priority?: boolean }) {
  const mediaClass = [styles.slideMedia, slide.imageClassName]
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

export function BulletinHoverLightboxCard({
  className,
  label,
  accent,
  yearItalic,
  stageClassName,
  slides,
  caption,
  uploadedBy,
}: BulletinHoverLightboxCardProps) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);

  const slideCount = slides.length;
  const current = slides[index]!;

  const advanceOnHover = useCallback(() => {
    if (slideCount < 2) return;
    setIndex((i) => (i + 1) % slideCount);
  }, [slideCount]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen(true);
    }
  };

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
        className={styles.viewport}
        data-image-frame
        role="button"
        tabIndex={0}
        aria-label={`${label}, image ${index + 1} of ${slideCount}. Hover for next, click to enlarge.`}
        aria-haspopup="dialog"
        aria-expanded={open}
        onMouseEnter={advanceOnHover}
        onClick={() => setOpen(true)}
        onKeyDown={onKeyDown}
      >
        <div className={[styles.stage, stageClassName].filter(Boolean).join(" ")}>
          <SlideMedia key={current.src} slide={current} priority={index === 0} />
        </div>
      </figure>
      <p className={[cardStyles.caption, styles.caption].join(" ")}>{caption}</p>
      <BulletinUploadCredit seed={slides[0]!.src} name={uploadedBy} />
      <MediaLightbox
        open={open}
        onClose={() => setOpen(false)}
        slide={current}
        label={label}
      />
    </article>
  );
}