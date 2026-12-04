"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "./RandomNailText.module.css";

type SwapPace = "default" | "fast";

type RandomNailTextProps = {
  text: string;
  className?: string;
  /** Periodic letter swaps (header). Off = fixed random mix per letter. */
  animate?: boolean;
  /** How often animated letters swap fonts. */
  swapPace?: SwapPace;
  /** Flow inside links and wrapping headlines. */
  inline?: boolean;
  /** Hover to swap a letter’s font. Off for static ransom mixes (e.g. article titles). */
  interactive?: boolean;
};

const swapPaceTiming: Record<
  SwapPace,
  { delayMin: number; delayMax: number; kickoffMax: number; toggle: boolean }
> = {
  default: { delayMin: 1400, delayMax: 4750, kickoffMax: 2250, toggle: false },
  fast: { delayMin: 1440, delayMax: 4160, kickoffMax: 2800, toggle: true },
};

type LetterFont = "primary" | "nail";

const variantClass: Record<LetterFont, string> = {
  primary: styles.primary,
  nail: styles.nail,
};

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

/** Figma VF is default; Connect variants appear as occasional substitutions. */
function randomVariant(): LetterFont {
  return Math.random() < 0.82 ? "primary" : "nail";
}

/** One pick per letter on load (article headlines). */
function randomVariantEven(): LetterFont {
  return Math.random() < 0.5 ? "primary" : "nail";
}

function toggleVariant(variant: LetterFont): LetterFont {
  return variant === "primary" ? "nail" : "primary";
}

type TextRun = { type: "word" | "space"; text: string };

/** Keep ransom letters together; let the line break only between words. */
function splitTextRuns(text: string): TextRun[] {
  const runs: TextRun[] = [];
  let index = 0;

  while (index < text.length) {
    if (text[index] === " ") {
      let end = index;
      while (end < text.length && text[end] === " ") {
        end += 1;
      }
      runs.push({ type: "space", text: text.slice(index, end) });
      index = end;
      continue;
    }

    let end = index;
    while (end < text.length && text[end] !== " ") {
      end += 1;
    }
    runs.push({ type: "word", text: text.slice(index, end) });
    index = end;
  }

  return runs;
}

function NailLetter({
  char,
  letterKey,
  animate,
  swapPace,
  interactive,
}: {
  char: string;
  letterKey: string;
  animate: boolean;
  swapPace: SwapPace;
  interactive: boolean;
}) {
  const [variant, setVariant] = useState<LetterFont>("primary");
  const hoverPausedRef = useRef(false);

  useEffect(() => {
    if (char === " ") {
      return;
    }

    if (!animate) {
      setVariant(randomVariantEven());
      return;
    }

    const timing = swapPaceTiming[swapPace];
    setVariant(randomVariant());

    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const schedule = () => {
      const delay = randomBetween(timing.delayMin, timing.delayMax);
      timeoutId = setTimeout(() => {
        if (hoverPausedRef.current) {
          schedule();
          return;
        }
        if (timing.toggle) {
          setVariant((current) => toggleVariant(current));
        } else if (Math.random() > 0.45) {
          setVariant(randomVariant());
        }
        schedule();
      }, delay);
    };

    const kickoff = setTimeout(
      schedule,
      randomBetween(0, timing.kickoffMax),
    );

    return () => {
      clearTimeout(kickoff);
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
      }
    };
  }, [animate, char, letterKey, swapPace]);

  if (char === " ") {
    return <span className={styles.space}> </span>;
  }

  const slotClass = [
    styles.letterSlot,
    interactive ? styles.letterSlotInteractive : "",
  ]
    .filter(Boolean)
    .join(" ");

  const glyphClass = [styles.letterGlyph, variantClass[variant]]
    .filter(Boolean)
    .join(" ");

  return (
    <span
      className={slotClass}
      onMouseEnter={
        interactive
          ? () => {
              hoverPausedRef.current = true;
              setVariant((current) => toggleVariant(current));
            }
          : undefined
      }
      onMouseLeave={
        interactive
          ? () => {
              hoverPausedRef.current = false;
              setVariant((current) => toggleVariant(current));
            }
          : undefined
      }
    >
      <span className={[styles.letterMeasure, styles.primary].join(" ")} aria-hidden>
        {char}
      </span>
      <span className={[styles.letterMeasure, styles.nail].join(" ")} aria-hidden>
        {char}
      </span>
      <span className={glyphClass}>{char}</span>
    </span>
  );
}

export function RandomNailText({
  text,
  className,
  animate: animateProp,
  swapPace = "default",
  inline = false,
  interactive = true,
}: RandomNailTextProps) {
  const id = useId();
  const [motionAnimate, setMotionAnimate] = useState(false);

  useEffect(() => {
    if (animateProp === false) {
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    setMotionAnimate(!reduced.matches);

    const onChange = () => setMotionAnimate(!reduced.matches);
    reduced.addEventListener("change", onChange);
    return () => reduced.removeEventListener("change", onChange);
  }, [animateProp]);

  const letterAnimate =
    animateProp === false ? false : animateProp === true ? true : motionAnimate;

  let letterIndex = 0;

  return (
    <span
      className={[inline ? styles.rootInline : styles.root, className]
        .filter(Boolean)
        .join(" ")}
    >
      {splitTextRuns(text).map((run, runIndex) => {
        if (run.type === "space") {
          return (
            <span key={`${id}-space-${runIndex}`} className={styles.space}>
              {run.text}
            </span>
          );
        }

        return (
          <span key={`${id}-word-${runIndex}`} className={styles.word}>
            {[...run.text].map((char) => {
              const index = letterIndex;
              letterIndex += 1;
              return (
                <NailLetter
                  key={`${id}-${index}`}
                  char={char}
                  letterKey={`${id}-${index}-${char}`}
                  animate={letterAnimate}
                  swapPace={swapPace}
                  interactive={interactive}
                />
              );
            })}
          </span>
        );
      })}
    </span>
  );
}