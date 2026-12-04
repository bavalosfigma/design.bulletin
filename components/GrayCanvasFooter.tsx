"use client";

import { useCallback, useState } from "react";
import { GrayCanvasButterflySky } from "@/components/GrayCanvasButterflySky";
import { GrayCanvasMark } from "@/components/GrayCanvasMark";
import styles from "./GrayCanvasFooter.module.css";
import sectionStyles from "./HomeBody.module.css";

const MODES = [
  { id: "butterfly" as const, author: "Maria" },
  { id: "grid" as const, author: "Kat" },
] as const;

function footerCredit(author: string) {
  return `Footer by ${author}`;
}

export function GrayCanvasFooter() {
  const [index, setIndex] = useState(0);
  const mode = MODES[index]!;
  const creditLabel = footerCredit(mode.author);

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % MODES.length);
  }, []);

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + MODES.length) % MODES.length);
  }, []);

  const onSectionKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    }
  };

  return (
    <section
      className={`${sectionStyles.endSection} ${
        mode.id === "grid" ? styles.footGrid : styles.footButterfly
      }`}
      aria-label={creditLabel}
    >
      {mode.id === "grid" ? (
        <div
          className={styles.dotTrailLayer}
          data-gray-dot-canvas
          aria-hidden
        />
      ) : null}
      <div
        className={styles.modeControls}
        role="group"
        tabIndex={0}
        aria-label={creditLabel}
        onKeyDown={onSectionKeyDown}
      >
        <button
          type="button"
          className={styles.modeArrow}
          onClick={goPrev}
          aria-label="Previous canvas"
        >
          ←
        </button>
        <div className={styles.modeLabel} aria-live="polite">
          <span className={styles.modeLabelPrefix}>Footer by</span>
          <span>{mode.author}</span>
        </div>
        <button
          type="button"
          className={styles.modeArrow}
          onClick={goNext}
          aria-label="Next canvas"
        >
          →
        </button>
      </div>
      {mode.id === "grid" ? (
        <div className={styles.gridStage}>
          <GrayCanvasMark />
        </div>
      ) : (
        <GrayCanvasButterflySky />
      )}
    </section>
  );
}