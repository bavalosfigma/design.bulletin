import {
  BulletinImageHeader,
  type BulletinAccentColor,
} from "@/components/BulletinImageHeader";
import { BulletinUploadCredit } from "@/components/BulletinUploadCredit";
import { withBasePath } from "@/lib/withBasePath";
import styles from "./BulletinImageCard.module.css";

type BulletinVideoCardProps = {
  className?: string;
  label: string;
  accent: BulletinAccentColor;
  yearItalic?: boolean;
  video: {
    src: string;
    width: number;
    height: number;
    className?: string;
    poster?: string;
  };
  figureClassName?: string;
  caption: React.ReactNode;
};

export function BulletinVideoCard({
  className,
  label,
  accent,
  yearItalic,
  video,
  figureClassName,
  caption,
}: BulletinVideoCardProps) {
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
        className={[styles.imageFrame, figureClassName]
          .filter(Boolean)
          .join(" ")}
        data-image-frame
      >
        <video
          className={video.className}
          width={video.width}
          height={video.height}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={video.poster ? withBasePath(video.poster) : undefined}
        >
          <source src={withBasePath(video.src)} type="video/mp4" />
        </video>
      </figure>
      <p className={styles.caption}>{caption}</p>
      <BulletinUploadCredit seed={video.src} />
    </article>
  );
}