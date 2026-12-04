import Link from "next/link";
import { OrangeDotsArt } from "@/components/OrangeDotsArt";
import { RandomNailText } from "@/components/RandomNailText";
import styles from "./SiteHeader.module.css";

type NavItem = { href: string; label: string };

const navItems: NavItem[] = [
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
  { href: "/alumni", label: "Alumni" },
  { href: "/gallery", label: "Gallery" },
];

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.headerGrid}>
        <h1 className={styles.brandTitle}>
          <span className={styles.brandFirstLine}>
            <OrangeDotsArt className={styles.brandMark} />
            <RandomNailText text="Figma" />
          </span>
          <RandomNailText text="Design Dept" className={styles.brandSubline} />
        </h1>

        <div className={styles.blurbColumn}>
          <p className={styles.description} data-site-description>
            Lorem ipsum dolor sit amet consectetur. Ullamcorper mi pretium leo id
            sit. Lorem ipsum dolor sit amet consectetur. Ullamcorper mi pretium
            leo id sit.
          </p>
          <div className={styles.recentMeta}>
            <p className={styles.recentMetaLine}>Recently added</p>
            <p className={styles.recentMetaUpdated}>Updated Dec 12, 2026</p>
          </div>
        </div>

        <nav className={styles.nav} aria-label="Primary" data-site-nav>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className={styles.link}>
              {item.label}
            </Link>
          ))}
          <Link
            href="https://www.figma.com/careers/#job-openings"
            className={styles.cta}
          >
            Apply
          </Link>
        </nav>
      </div>
    </header>
  );
}