"use client";

import { useEffect, useRef } from "react";
import styles from "./MultiplayerCursor.module.css";

const POINTER_OUTLINE =
  "M2.93938 2.93938C3.35531 2.52345 3.97597 2.38901 4.52673 2.59555L15.5267 6.72055C16.1416 6.95111 16.535 7.55477 16.4976 8.21034C16.4603 8.86592 16.0009 9.421 15.3638 9.58026L10.737 10.737L9.58026 15.3638C9.421 16.0009 8.86592 16.4603 8.21034 16.4976C7.55477 16.535 6.95111 16.1416 6.72055 15.5267L2.59555 4.52673C2.38901 3.97597 2.52345 3.35531 2.93938 2.93938Z";

const POINTER_INNER =
  "M4.17558 3.53185C3.99199 3.463 3.7851 3.50782 3.64646 3.64646C3.50782 3.7851 3.463 3.99199 3.53185 4.17558L7.65685 15.1756C7.7337 15.3805 7.93492 15.5117 8.15345 15.4992C8.37197 15.4868 8.557 15.3336 8.61009 15.1213L9.91232 9.91232L15.1213 8.61009C15.3336 8.557 15.4868 8.37197 15.4992 8.15345C15.5117 7.93492 15.3805 7.7337 15.1756 7.65685L4.17558 3.53185Z";

export type MultiplayerCursorVariant =
  | "blue"
  | "green"
  | "red"
  | "purple"
  | "pink"
  | "gray"
  | "yellow";

type RoamBounds = {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
};

type MultiplayerCursorProps = {
  /** When omitted, only the pointer is shown. */
  name?: string;
  variant: MultiplayerCursorVariant;
  className?: string;
  /** Roam inside the parent box; off when user prefers reduced motion. */
  animate?: boolean;
};

function driftSeedFromKey(key: string): number {
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (Math.imul(31, hash) + key.charCodeAt(i)) | 0;
  }
  return hash >>> 0;
}

function mulberry32(seed: number) {
  return () => {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function roamBoundsFor(el: HTMLElement, parent: HTMLElement): RoamBounds {
  const pad = 6;
  const pw = parent.clientWidth;
  const ph = parent.clientHeight;
  const cw = el.offsetWidth;
  const ch = el.offsetHeight;
  const minX = pad;
  const minY = pad;
  const maxX = Math.max(minX, pw - cw - pad);
  const maxY = Math.max(minY, ph - ch - pad);
  return { minX, minY, maxX, maxY };
}

function randomPointInBounds(rand: () => number, bounds: RoamBounds) {
  const spanX = bounds.maxX - bounds.minX;
  const spanY = bounds.maxY - bounds.minY;
  return {
    x: bounds.minX + rand() * spanX,
    y: bounds.minY + rand() * spanY,
  };
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function CursorPointer({ variant }: { variant: MultiplayerCursorVariant }) {
  return (
    <svg
      className={styles.pointer}
      width={64}
      height={64}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <g className={styles.pointerShadow}>
        <path
          d={POINTER_OUTLINE}
          fillRule="evenodd"
          clipRule="evenodd"
          fill="white"
        />
      </g>
      <path
        d={POINTER_INNER}
        fillRule="evenodd"
        clipRule="evenodd"
        className={styles.pointerFill}
        data-variant={variant}
      />
    </svg>
  );
}

export function MultiplayerCursor({
  name,
  variant,
  className,
  animate = true,
}: MultiplayerCursorProps) {
  const labelled = Boolean(name);
  const rootRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!animate) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const el = rootRef.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;

    const rand = mulberry32(driftSeedFromKey(name ?? variant));
    const rotateDeg = 2.5;

    let bounds = roamBoundsFor(el, parent);
    let x = bounds.minX;
    let y = bounds.minY;
    let rot = 0;
    let targetX = x;
    let targetY = y;
    let targetRot = 0;
    let rafId = 0;
    let nextTargetTimeout: ReturnType<typeof setTimeout> | undefined;

    const applyPosition = () => {
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.transform = `rotate(${rot}deg)`;
    };

    const pickTarget = () => {
      bounds = roamBoundsFor(el, parent);
      const point = randomPointInBounds(rand, bounds);
      targetX = point.x;
      targetY = point.y;
      targetRot = (rand() - 0.5) * 2 * rotateDeg;
    };

    const scheduleNextTarget = () => {
      const delayMs = 2400 + rand() * 3600;
      nextTargetTimeout = setTimeout(() => {
        pickTarget();
        scheduleNextTarget();
      }, delayMs);
    };

    const initial = randomPointInBounds(rand, bounds);
    x = initial.x;
    y = initial.y;
    applyPosition();
    pickTarget();
    scheduleNextTarget();

    const tick = () => {
      const dx = targetX - x;
      const dy = targetY - y;
      const dist = Math.hypot(dx, dy);
      const ease = dist > 120 ? 0.022 : 0.038;

      x += dx * ease;
      y += dy * ease;
      rot += (targetRot - rot) * ease;

      bounds = roamBoundsFor(el, parent);
      x = clamp(x, bounds.minX, bounds.maxX);
      y = clamp(y, bounds.minY, bounds.maxY);

      applyPosition();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const resizeObserver = new ResizeObserver(() => {
      bounds = roamBoundsFor(el, parent);
      x = clamp(x, bounds.minX, bounds.maxX);
      y = clamp(y, bounds.minY, bounds.maxY);
      targetX = clamp(targetX, bounds.minX, bounds.maxX);
      targetY = clamp(targetY, bounds.minY, bounds.maxY);
      applyPosition();
    });
    resizeObserver.observe(parent);

    const stopOnReducedMotion = () => {
      if (!motionQuery.matches) return;
      if (nextTargetTimeout) clearTimeout(nextTargetTimeout);
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      el.style.left = "";
      el.style.top = "";
      el.style.transform = "";
    };

    motionQuery.addEventListener("change", stopOnReducedMotion);

    return () => {
      if (nextTargetTimeout) clearTimeout(nextTargetTimeout);
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      motionQuery.removeEventListener("change", stopOnReducedMotion);
      el.style.left = "";
      el.style.top = "";
      el.style.transform = "";
    };
  }, [animate, name, variant]);

  return (
    <span
      ref={rootRef}
      className={[
        styles.cursor,
        labelled ? styles.withLabel : styles.pointerOnly,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-hidden
    >
      {labelled ? (
        <span className={styles.labelledLayout}>
          <CursorPointer variant={variant} />
          <span className={styles.label} data-variant={variant}>
            {name}
          </span>
        </span>
      ) : (
        <CursorPointer variant={variant} />
      )}
    </span>
  );
}