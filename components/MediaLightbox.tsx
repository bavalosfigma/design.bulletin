"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { BulletinSlide } from "@/lib/bulletinSlide";
import { withBasePath } from "@/lib/withBasePath";
import styles from "./ImageLightbox.module.css";

type MediaLightboxProps = {
  open: boolean;
  onClose: () => void;
  slide: BulletinSlide;
  label: string;
};

export function MediaLightbox({ open, onClose, slide, label }: MediaLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) dialog.showModal();
      closeRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onCancel = (event: Event) => {
      event.preventDefault();
      onClose();
    };

    dialog.addEventListener("cancel", onCancel);
    return () => dialog.removeEventListener("cancel", onCancel);
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.lightbox}
      aria-label={`${label} — enlarged`}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className={styles.panel}>
        <figure className={styles.figure}>
          {slide.media === "video" ? (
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
          ) : (
            <Image
              src={withBasePath(slide.src)}
              alt={slide.alt}
              width={slide.width}
              height={slide.height}
              className={styles.image}
              sizes="(max-width: 720px) 92vw, 720px"
            />
          )}
        </figure>
        <button
          ref={closeRef}
          type="button"
          className={styles.close}
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </dialog>
  );
}