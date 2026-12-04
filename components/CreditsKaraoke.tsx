"use client";

import { useAlumniMarquee } from "@/components/AlumniMarqueeContext";
import {
  buildGraduationKaraokeLines,
  getActiveKaraokeLineIndex,
  GRADUATION_INSTRUMENTAL_INTRO_MS,
} from "@/lib/graduationKaraoke";
import { useEffect, useMemo, useState } from "react";
import styles from "./CreditsKaraoke.module.css";

type CreditsKaraokeProps = {
  layout?: "fixed" | "inline";
};

export function CreditsKaraoke({ layout = "fixed" }: CreditsKaraokeProps) {
  const { marqueeOpen, getCreditsAudio } = useAlumniMarquee();
  const lines = useMemo(() => buildGraduationKaraokeLines(), []);
  const [timeMs, setTimeMs] = useState(0);

  useEffect(() => {
    if (!marqueeOpen) {
      setTimeMs(0);
      return;
    }

    let raf = 0;
    const tick = () => {
      const audio = getCreditsAudio();
      setTimeMs(audio.currentTime * 1000);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [getCreditsAudio, marqueeOpen]);

  const showIntro = timeMs < GRADUATION_INSTRUMENTAL_INTRO_MS;
  const introSecondsLeft = Math.max(
    0,
    Math.ceil((GRADUATION_INSTRUMENTAL_INTRO_MS - timeMs) / 1000),
  );
  const activeLineIndex = getActiveKaraokeLineIndex(timeMs, lines);
  const activeLine = activeLineIndex >= 0 ? lines[activeLineIndex] : null;

  if (!marqueeOpen) {
    return null;
  }

  if (!showIntro && !activeLine) {
    return null;
  }

  return (
    <div
      className={[
        styles.root,
        layout === "inline" ? styles.rootInline : styles.rootFixed,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-hidden
    >
      {showIntro ? (
        <p className={styles.intro}>
          <span className={`${styles.word} ${styles.introLabel}`}>
            instrumental intro
          </span>
          <span className={`${styles.word} ${styles.introCount}`} key={introSecondsLeft}>
            {introSecondsLeft} seconds
          </span>
        </p>
      ) : null}
      {!showIntro && activeLine ? (
        <p className={styles.line} key={activeLine.index}>
          {activeLine.words.map((word) => {
            const isSingNow = timeMs >= word.startMs && timeMs < word.endMs;
            return (
              <span
                key={`${word.startMs}-${word.text}`}
                className={`${styles.lineWord} ${isSingNow ? styles.lineWordSing : ""}`}
              >
                {word.text}
              </span>
            );
          })}
        </p>
      ) : null}
    </div>
  );
}