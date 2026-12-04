"use client";

import Image from "next/image";
import { LightboxShell } from "@/components/LightboxShell";
import { useLightboxSlidesReady } from "@/lib/useLightboxSlidesReady";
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
  const slidesReady = useLightboxSlidesReady(open, [
    {
      src: image.src,
      alt: image.alt,
      width: image.width,
      height: image.height,
    },
  ]);

  return (
    <LightboxShell
      open={open}
      onClose={onClose}
      ariaLabel={`${label} — enlarged`}
    >
      <div className={styles.page}>
        <div className={styles.mediaColumn}>
          <div className={styles.mediaStage} aria-busy={!slidesReady}>
            {!slidesReady ? (
              <div className={styles.mediaLoading}>
                <p className={styles.mediaLoadingLabel}>Loading</p>
              </div>
            ) : null}
            <div className={styles.carousel}>
              <figure className={styles.figure}>
                <Image
                  src={withBasePath(image.src)}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  className={styles.image}
                  sizes="(max-width: 900px) 100vw, 50vw"
                />
              </figure>
            </div>
          </div>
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