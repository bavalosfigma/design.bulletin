import Image from "next/image";
import { withBasePath } from "@/lib/withBasePath";
import styles from "./GrayCanvasMark.module.css";

/** Center mark on the gray grid footer (Figma node 876:48037). */
export function GrayCanvasMark() {
  return (
    <div className={styles.mark} aria-hidden>
      <Image
        src={withBasePath("/images/figma-design-department.svg")}
        alt=""
        width={1314}
        height={455}
        className={styles.art}
        sizes="(max-width: 72rem) 94vw, 72rem"
      />
    </div>
  );
}