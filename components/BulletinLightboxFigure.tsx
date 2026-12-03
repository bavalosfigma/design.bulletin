"use client";

import { useState } from "react";
import { ImageLightbox } from "@/components/ImageLightbox";
import cardStyles from "./BulletinImageCard.module.css";
import styles from "./BulletinLightboxFigure.module.css";

type BulletinLightboxFigureProps = {
  label: string;
  figureClassName?: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    className?: string;
  };
  children: React.ReactNode;
};

export function BulletinLightboxFigure({
  label,
  figureClassName,
  image,
  children,
}: BulletinLightboxFigureProps) {
  const [open, setOpen] = useState(false);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen(true);
    }
  };

  return (
    <>
      <figure
        className={[cardStyles.imageFrame, styles.frame, figureClassName]
          .filter(Boolean)
          .join(" ")}
        data-image-frame
        role="button"
        tabIndex={0}
        aria-label={`${label}, open enlarged image`}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        onKeyDown={onKeyDown}
      >
        {children}
      </figure>
      <ImageLightbox
        open={open}
        onClose={() => setOpen(false)}
        image={image}
        label={label}
      />
    </>
  );
}