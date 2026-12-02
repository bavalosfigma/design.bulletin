import Image from "next/image";
import {
  BulletinImageHeader,
  type BulletinAccentColor,
} from "@/components/BulletinImageHeader";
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
}: BulletinImageCardProps) {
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
      <figure
        className={[styles.imageFrame, figureClassName]
          .filter(Boolean)
          .join(" ")}
        data-image-frame
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className={image.className}
        />
      </figure>
      <p className={styles.caption}>{caption}</p>
    </article>
  );
}