"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { withBasePath } from "@/lib/withBasePath";
import styles from "./ImageLightbox.module.css";

type ImageLightboxProps = {
  open: boolean;
  onClose: () => void;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  label: string;
};

export function ImageLightbox({
  open,
  onClose,
  image,
  label,
}: ImageLightboxProps) {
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
          <Image
            src={withBasePath(image.src)}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className={styles.image}
            sizes="(max-width: 720px) 92vw, 720px"
          />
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