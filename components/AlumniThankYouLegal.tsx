"use client";

import Link from "next/link";
import homeStyles from "./HomeBody.module.css";

const LEGAL_LINKS = [
  { href: "https://www.figma.com/terms/", label: "Terms" },
  { href: "https://www.figma.com/privacy/", label: "Privacy" },
] as const;

const LEGAL_COLUMNS = [
  {
    kind: "copyright" as const,
    gridClass: homeStyles.thankYouLegalCol8,
  },
  {
    kind: "link" as const,
    gridClass: homeStyles.thankYouLegalCol9,
    ...LEGAL_LINKS[0]!,
  },
  {
    kind: "link" as const,
    gridClass: homeStyles.thankYouLegalCol10,
    ...LEGAL_LINKS[1]!,
  },
];

export function AlumniThankYouLegal() {
  const year = new Date().getFullYear();

  return (
    <nav className={homeStyles.thankYouLegal} aria-label="Figma legal">
      {LEGAL_COLUMNS.map((item) =>
        item.kind === "copyright" ? (
          <p
            key="copyright"
            className={`${homeStyles.thankYouCopyright} ${item.gridClass}`}
          >
            &copy; {year} Figma
          </p>
        ) : (
          <Link
            key={item.href}
            href={item.href}
            className={`${homeStyles.thankYouLegalLink} ${item.gridClass}`}
          >
            {item.label}
          </Link>
        ),
      )}
    </nav>
  );
}