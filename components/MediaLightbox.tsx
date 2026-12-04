"use client";

import Image from "next/image";
import { ClippedSlideRail } from "@/components/ClippedSlideRail";
import { LightboxShell } from "@/components/LightboxShell";
import type { BulletinSlide } from "@/lib/bulletinSlide";
import { useClippedSlideTransition } from "@/lib/useClippedSlideTransition";
import { useLightboxSlidesReady } from "@/lib/useLightboxSlidesReady";
import { withBasePath } from "@/lib/withBasePath";
import styles from "./ImageLightbox.module.css";

type MediaLightboxProps = {
  open: boolean;
  onClose: () => void;
  slides: BulletinSlide[];
  initialIndex?: number;
  label: string;
};

function LightboxSlide({ slide }: { slide: BulletinSlide }) {
  if (slide.media === "video") {
    return (
      <video
        className={styles.image}
        width={slide.width}
        height={slide.height}
        autoPlay
        muted
        loop
        playsInline
        controls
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
      className={styles.image}
      sizes="(max-width: 900px) 100vw, 50vw"
    />
  );
}

export function MediaLightbox({
  open,
  onClose,
  slides,
  initialIndex = 0,
  label,
}: MediaLightboxProps) {
  const slideCount = slides.length;
  const resolvedInitial = Math.min(
    Math.max(initialIndex, 0),
    Math.max(slideCount - 1, 0),
  );
  const { index, anim, requestTransition, onTrackTransitionEnd } =
    useClippedSlideTransition(resolvedInitial, open);
  const slidesReady = useLightboxSlidesReady(open, slides);

  const goPrev = () => {
    if (!slidesReady || slideCount < 2) return;
    const to = (index - 1 + slideCount) % slideCount;
    requestTransition(to, -1);
  };

  const goNext = () => {
    if (!slidesReady || slideCount < 2) return;
    const to = (index + 1) % slideCount;
    requestTransition(to, 1);
  };

  const onDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!slidesReady) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  };

  const onMediaStageClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!slidesReady || slideCount < 2) return;
    const target = event.target as HTMLElement;
    if (target.closest("video, button, a")) return;
    goNext();
  };

  const carouselLabel =
    slideCount > 1
      ? `${label} — image ${index + 1} of ${slideCount}`
      : `${label} — enlarged`;

  return (
    <LightboxShell
      open={open}
      onClose={onClose}
      ariaLabel={carouselLabel}
      onKeyDown={onDialogKeyDown}
    >
      <div className={styles.page}>
        <div className={styles.mediaColumn}>
          <div
            className={[
              styles.mediaStage,
              slideCount > 1 && slidesReady ? styles.mediaStageAdvance : "",
              slideCount > 1 && !slidesReady ? styles.mediaStageBlocked : "",
            ]
              .filter(Boolean)
              .join(" ")}
            onClick={onMediaStageClick}
            aria-busy={!slidesReady}
          >
            {!slidesReady ? (
              <div className={styles.mediaLoading}>
                <p className={styles.mediaLoadingLabel}>Loading</p>
              </div>
            ) : null}
            <div className={styles.carousel}>
              <ClippedSlideRail
                anim={anim}
                index={index}
                clipClassName={styles.slideClip}
                paneClassName={styles.slidePane}
                slideKey={(i) => slides[i]!.src}
                renderPane={(i) => (
                  <figure className={styles.figure}>
                    <LightboxSlide slide={slides[i]!} />
                  </figure>
                )}
                onTrackTransitionEnd={onTrackTransitionEnd}
              />
            </div>
          </div>
          {slideCount > 1 ? (
            <div className={styles.navBar}>
              <div className={styles.navControls}>
                <button
                  type="button"
                  className={styles.nav}
                  onClick={goPrev}
                  disabled={!slidesReady}
                  aria-label="Previous image"
                >
                  Prev
                </button>
                <button
                  type="button"
                  className={styles.nav}
                  onClick={goNext}
                  disabled={!slidesReady}
                  aria-label="Next image"
                >
                  Next
                </button>
              </div>
              <p className={styles.counter} aria-live="polite">
                {index + 1} / {slideCount}
              </p>
            </div>
          ) : null}
        </div>
        <p className={styles.description}>
          Lorem ipsum dolor sit amet consectetur. Ullamcorper mi pretium leo id
          sit amet consectetur elit. Sed do eiusmod tempor incididunt ut labore
          et dolore magna aliqua.
        </p>
      </div>
    </LightboxShell>
  );
}