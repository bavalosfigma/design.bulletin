"use client";

import { withBasePath } from "@/lib/withBasePath";
import { useAlumniMarquee } from "@/components/AlumniMarqueeContext";
import styles from "./AlumniThankYouNote.module.css";

export function AlumniThankYouNote() {
  const { marqueeOpen, onMarqueeToggle } = useAlumniMarquee();

  return (
    <div className={styles.note}>
      <video
        className={styles.flower}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden
      >
        <source src={withBasePath("/videos/flower.webm")} type="video/webm" />
      </video>
      <p>
        Figma wouldn&apos;t be where it is today without some of the most talented
        people in the design world. We want to thank everyone who has been a part
        of making Figma what it is today.
      </p>
      <button
        type="button"
        className={styles.noteButton}
        aria-expanded={marqueeOpen}
        onClick={onMarqueeToggle}
      >
        See who helped us along the way
      </button>
    </div>
  );
}