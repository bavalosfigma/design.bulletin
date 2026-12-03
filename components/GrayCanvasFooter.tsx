"use client";

import { useCallback, useState } from "react";
import { GrayCanvasButterflySky } from "@/components/GrayCanvasButterflySky";
import { GrayCanvasMark } from "@/components/GrayCanvasMark";
import styles from "./GrayCanvasFooter.module.css";
import sectionStyles from "./HomeBody.module.css";

const MODES = [
  { id: "grid" as const, label: "Gray grid" },
  { id: "butterfly" as const, label: "Butterflies" },
];

export function GrayCanvasFooter() {
  const [index, setIndex] = useState(0);
  const mode = MODES[index]!;

  const advance = useCallback(() => {
    setIndex((i) => (i + 1) % MODES.length);
  }, []);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      advance();
    }
  };

  return (
    <section
      className={`${sectionStyles.endSection} ${
        mode.id === "grid" ? styles.footGrid : styles.footButterfly
      }`}
      {...(mode.id === "grid" ? { "data-gray-dot-canvas": true } : {})}
      aria-label={mode.label}
    >
      <button
        type="button"
        className={`${styles.modeCarousel} ${
          mode.id === "butterfly" ? styles.modeCarouselButterfly : ""
        }`}
        onClick={advance}
        onKeyDown={onKeyDown}
        aria-label={`Canvas mode: ${mode.label}. Click for next.`}
      >
        {mode.label}
        <span className={styles.modeCounter} aria-hidden>
          {index + 1} of {MODES.length}
        </span>
      </button>
      {mode.id === "grid" ? <GrayCanvasMark /> : <GrayCanvasButterflySky />}
    </section>
  );
}