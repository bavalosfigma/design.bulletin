import Image from "next/image";
import {
  BulletinImageHeader,
  type BulletinAccentColor,
} from "@/components/BulletinImageHeader";
import { BulletinLightboxFigure } from "@/components/BulletinLightboxFigure";
import { BulletinUploadCredit } from "@/components/BulletinUploadCredit";
import { withBasePath } from "@/lib/withBasePath";
import styles from "./BulletinImageCard.module.css";

type LeadingIcon = {
  src: string;
  width: number;
  height: number;
  alt?: string;
};

type BulletinImageCardProps = {
  className?: string;
  label: string;
  accent: BulletinAccentColor;
  yearItalic?: boolean;
  icon?: LeadingIcon;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    className?: string;
  };
  figureClassName?: string;
  caption: React.ReactNode;
  uploadedBy?: string;
  action?: { href: string; label: string };
  lightbox?: boolean;
};

export function BulletinImageCard({
  className,
  label,
  accent,
  yearItalic,
  icon,
  image,
  figureClassName,
  caption,
  uploadedBy,
  action,
  lightbox,
}: BulletinImageCardProps) {
  const imageNode = (
    <Image
      src={withBasePath(image.src)}
      alt={image.alt}
      width={image.width}
      height={image.height}
      className={image.className}
    />
  );

  return (
    <article
      className={[styles.card, className].filter(Boolean).join(" ")}
      data-bulletin-image-card
    >
      <BulletinImageHeader
        label={label}
        accent={accent}
        yearItalic={yearItalic}
        icon={icon}
      />
      {lightbox ? (
        <BulletinLightboxFigure
          label={label}
          figureClassName={figureClassName}
          image={image}
        >
          {imageNode}
        </BulletinLightboxFigure>
      ) : (
        <figure
          className={[styles.imageFrame, figureClassName]
            .filter(Boolean)
            .join(" ")}
          data-image-frame
        >
          {imageNode}
        </figure>
      )}
      <p className={styles.caption}>{caption}</p>
      <BulletinUploadCredit seed={image.src} name={uploadedBy} />
      {action ? (
        <a className={styles.cardAction} href={action.href}>
          {action.label}
        </a>
      ) : null}
    </article>
  );
}