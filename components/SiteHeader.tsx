import Link from "next/link";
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
          <span className={styles.brandLine}>Figma</span>
          <span className={styles.brandLine}>Design Dept</span>
        </h1>

        <p className={styles.tagline}>
          A design repository for Figma&rsquo;s design team.
        </p>

        <nav className={styles.nav} aria-label="Primary">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className={styles.link}>
              {item.label}
            </Link>
          ))}
          <Link href="/apply" className={styles.cta}>
            Apply
          </Link>
        </nav>
      </div>
    </header>
  );
}