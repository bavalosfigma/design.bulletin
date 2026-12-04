"use client";

import { useAlumniMarquee } from "@/components/AlumniMarqueeContext";
import styles from "./AlumniThankYouNote.module.css";

export function AlumniThankYouNote() {
  const { marqueeOpen, onMarqueeToggle } = useAlumniMarquee();

  return (
    <div className={styles.note}>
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
        {marqueeOpen
          ? "Stop playing Vitamin C please"
          : "See who helped us along the way"}
      </button>
    </div>
  );
}