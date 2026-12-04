import { withBasePath } from "@/lib/withBasePath";
import styles from "./AlumniThankYouNote.module.css";

export function AlumniThankYouFlower() {
  return (
    <video
      className={styles.mark}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      aria-hidden
    >
      <source src={withBasePath("/videos/figma.webm")} type="video/webm" />
    </video>
  );
}