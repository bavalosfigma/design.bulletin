import Image from "next/image";
import Link from "next/link";
import { withBasePath } from "@/lib/withBasePath";
import styles from "./GrayCanvasMark.module.css";

/** Careers CTA on the gray grid footer (Figma Frame 2147282379). */
export function GrayCanvasMark() {
  return (
    <Link
      href="https://www.figma.com/careers/#job-openings"
      className={styles.applyLink}
    >
      <Image
        src={withBasePath("/images/join-the-team-script.svg")}
        alt=""
        width={757}
        height={118}
        className={styles.art}
        sizes="calc(100vw - 128px)"
        priority
        aria-hidden
      />
      <span className={styles.srOnly}>Join the team</span>
    </Link>
  );
}