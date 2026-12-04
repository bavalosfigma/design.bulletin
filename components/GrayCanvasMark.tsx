import Image from "next/image";
import Link from "next/link";
import { withBasePath } from "@/lib/withBasePath";
import styles from "./GrayCanvasMark.module.css";

/** Apply CTA centered on the gray grid footer (Figma node 882:48599). */
export function GrayCanvasMark() {
  return (
    <Link
      href="https://www.figma.com/careers/#job-openings"
      className={styles.applyLink}
    >
      <Image
        src={withBasePath("/images/apply-now-button.svg")}
        alt="Apply now"
        width={883}
        height={247}
        className={styles.art}
        sizes="600px"
        priority
      />
    </Link>
  );
}