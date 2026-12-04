"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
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

type LeadingIcon = {
  src: string;
  width: number;
  height: number;
  alt?: string;
};

type BulletinHoverLightboxCardProps = {
  className?: string;
  label: string;
  accent: BulletinAccentColor;
  yearItalic?: boolean;
  icon?: LeadingIcon;
  layout?: "crop" | "natural";
  viewportClassName?: string;
  stageClassName?: string;
  hoverSlide?: "second" | "random";
  slides: BulletinSlide[];
  caption: React.ReactNode;
  uploadedBy?: string;
};

function pickRandomHoverIndex(slideCount: number): number {
  if (slideCount < 2) return 0;
  return 1 + Math.floor(Math.random() * (slideCount - 1));
}

const CARD_IMAGE_SIZES = "(max-width: 900px) 50vw, 18vw";

function SlideMedia({
  slide,
  priority,
  className,
  onImageLoad,
}: {
  slide: BulletinSlide;
  priority?: boolean;
  className?: string;
  onImageLoad?: (event: React.SyntheticEvent<HTMLImageElement>) => void;
}) {
  const mediaClass = [styles.slideMedia, className, slide.imageClassName]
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
      sizes={CARD_IMAGE_SIZES}
      className={mediaClass}
      draggable={false}
      priority={priority}
      onLoad={onImageLoad}
    />
  );
}

function warmImageDecode(onLoadEvent: React.SyntheticEvent<HTMLImageElement>) {
  const img = onLoadEvent.currentTarget;
  void img.decode().catch(() => undefined);
}

export function BulletinHoverLightboxCard({
  className,
  label,
  accent,
  yearItalic,
  icon,
  layout = "crop",
  viewportClassName,
  stageClassName,
  hoverSlide = "second",
  slides,
  caption,
  uploadedBy,
}: BulletinHoverLightboxCardProps) {
  const [open, setOpen] = useState(false);
  const [lightboxInitialIndex, setLightboxInitialIndex] = useState(0);

  const slideCount = slides.length;
  const hoverSlideIndex = useMemo(() => {
    if (slideCount < 2) return 0;
    if (hoverSlide === "random") return pickRandomHoverIndex(slideCount);
    return 1;
  }, [hoverSlide, slideCount]);

  const openLightbox = (event: React.MouseEvent<HTMLElement>) => {
    const hoveredFrame =
      slideCount > 1 && event.currentTarget.matches(":hover");
    setLightboxInitialIndex(hoveredFrame ? hoverSlideIndex : 0);
    setOpen(true);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setLightboxInitialIndex(0);
      setOpen(true);
    }
  };

  return (
    <article
      className={[
        styles.card,
        layout === "natural" ? styles.cardNatural : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      data-bulletin-image-card
    >
      <BulletinImageHeader
        label={label}
        accent={accent}
        yearItalic={yearItalic}
        icon={icon}
      />
      <figure
        className={[styles.viewport, viewportClassName].filter(Boolean).join(" ")}
        data-image-frame
        role="button"
        tabIndex={0}
        aria-label={
          slideCount > 1
            ? `${label}. Hover for alternate photo, click to view all ${slideCount} images.`
            : `${label}. Click to enlarge.`
        }
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={openLightbox}
        onKeyDown={onKeyDown}
      >
        <div className={[styles.stage, stageClassName].filter(Boolean).join(" ")}>
          <SlideMedia
            slide={slides[0]!}
            priority
            className={styles.slideBase}
            onImageLoad={warmImageDecode}
          />
          {slideCount > 1 ? (
            <SlideMedia
              slide={slides[hoverSlideIndex]!}
              priority
              className={styles.slideHover}
              onImageLoad={warmImageDecode}
            />
          ) : null}
        </div>
      </figure>
      <p className={[cardStyles.caption, styles.caption].join(" ")}>{caption}</p>
      <BulletinUploadCredit seed={slides[0]!.src} name={uploadedBy} />
      <MediaLightbox
        open={open}
        onClose={() => setOpen(false)}
        slides={slides}
        initialIndex={lightboxInitialIndex}
        label={label}
      />
    </article>
  );
}