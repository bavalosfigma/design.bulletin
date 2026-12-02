"use client";

import { useEffect, useId, useState } from "react";
import styles from "./RandomNailText.module.css";

type RandomNailTextProps = {
  text: string;
  className?: string;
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

function toggleVariant(variant: LetterFont): LetterFont {
  return variant === "primary" ? "nail" : "primary";
}

function NailLetter({
  char,
  letterKey,
  animate,
}: {
  char: string;
  letterKey: string;
  animate: boolean;
}) {
  const [variant, setVariant] = useState<LetterFont>("primary");

  useEffect(() => {
    if (!animate || char === " ") {
      return;
    }

    setVariant(randomVariant());

    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const schedule = () => {
      const delay = randomBetween(1400, 4750);
      timeoutId = setTimeout(() => {
        if (Math.random() > 0.45) {
          setVariant(randomVariant());
        }
        schedule();
      }, delay);
    };

    const kickoff = setTimeout(schedule, randomBetween(0, 2250));

    return () => {
      clearTimeout(kickoff);
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
      }
    };
  }, [animate, char, letterKey]);

  if (char === " ") {
    return <span className={styles.space}> </span>;
  }

  return (
    <span
      className={[styles.letter, variantClass[variant]].join(" ")}
      onMouseEnter={() => setVariant((current) => toggleVariant(current))}
    >
      {char}
    </span>
  );
}

export function RandomNailText({ text, className }: RandomNailTextProps) {
  const id = useId();
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    setAnimate(!reduced.matches);

    const onChange = () => setAnimate(!reduced.matches);
    reduced.addEventListener("change", onChange);
    return () => reduced.removeEventListener("change", onChange);
  }, []);

  return (
    <span className={[styles.root, className].filter(Boolean).join(" ")}>
      {[...text].map((char, index) => (
        <NailLetter
          key={`${id}-${index}`}
          char={char}
          letterKey={`${id}-${index}-${char}`}
          animate={animate}
        />
      ))}
    </span>
  );
}