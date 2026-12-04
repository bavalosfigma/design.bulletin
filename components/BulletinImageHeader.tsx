import Image from "next/image";
import { withBasePath } from "@/lib/withBasePath";
import styles from "./BulletinImageHeader.module.css";

/** Accent swatches shared across image card headers */
export const bulletinAccentColors = {
  yellow: "var(--bulletin-yellow)",
  periwinkle: "var(--periwinkle)",
  orange: "var(--orange)",
  ice: "var(--bulletin-ice)",
  neonGreen: "var(--neon-green)",
  gold: "#b98e01",
  hotRed: "var(--hot-red)",
} as const;

export type BulletinAccentColor = keyof typeof bulletinAccentColors;

const bulletinAccentColorKeys = Object.keys(
  bulletinAccentColors,
) as BulletinAccentColor[];

export function randomBulletinAccentColor(
  rng: () => number = Math.random,
): BulletinAccentColor {
  const index = Math.floor(rng() * bulletinAccentColorKeys.length);
  return bulletinAccentColorKeys[index] ?? "hotRed";
}

type LeadingIcon = {
  src: string;
  width: number;
  height: number;
  alt?: string;
};

type BulletinImageHeaderProps = {
  label: string;
  year?: string;
  accent: BulletinAccentColor;
  yearItalic?: boolean;
  icon?: LeadingIcon;
};

export function BulletinImageHeader({
  label,
  year = "2026",
  accent,
  yearItalic = false,
  icon,
}: BulletinImageHeaderProps) {
  const accentBackground = bulletinAccentColors[accent];

  return (
    <header className={styles.row}>
      <span className={styles.category} data-image-category>
        {icon ? (
          <Image
            src={withBasePath(icon.src)}
            alt={icon.alt ?? ""}
            width={icon.width}
            height={icon.height}
            className={styles.icon}
          />
        ) : (
          <span
            className={styles.dot}
            style={{ background: accentBackground }}
          />
        )}
        <span className={styles.mono}>{label}</span>
      </span>
      <span
        className={[styles.year, yearItalic ? styles.yearItalic : ""]
          .filter(Boolean)
          .join(" ")}
      >
        {year}
      </span>
    </header>
  );
}