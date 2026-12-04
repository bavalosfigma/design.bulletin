import Link from "next/link";
import { DraggableBrandLogo } from "@/components/DraggableBrandLogo";
import { HeaderGridOverlay } from "@/components/HeaderGridOverlay";
import { TeamLink } from "@/components/TeamLink";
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
    <header className={styles.header} data-site-header>
      <HeaderGridOverlay />
      <div className={styles.headerGrid}>
        <h1 className={styles.brandTitle}>
          <span className={styles.brandTitleSrOnly}>Figma Design Dept</span>
          <DraggableBrandLogo />
        </h1>

        <div className={styles.blurbColumn}>
          <p className={styles.description} data-site-description>
            Here&apos;s what&apos;s going on at Figma Design.
          </p>
        </div>

        <nav className={styles.nav} aria-label="Primary" data-site-nav>
          {navItems.map((item) =>
            item.href === "/team" ? (
              <TeamLink key={item.href} className={styles.link} />
            ) : (
              <Link key={item.href} href={item.href} className={styles.link}>
                {item.label}
              </Link>
            ),
          )}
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