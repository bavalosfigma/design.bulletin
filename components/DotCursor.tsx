"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./DotCursor.module.css";

/** Bulletin palette swatches from figma.design-Working canvas 06 */
const CURSOR_PALETTE = [
  "#67ff7f",
  "#c7f8fb",
  "#ff7237",
  "#c4baff",
  "#fafd5d",
  "#721c1c",
  "#0a5c35",
  "#ffc9c1",
  "#b98e01",
] as const;

const DROP_INTERVAL_MS = 420;
const DOT_LIFETIME_MS = 5000;
const CANVAS_SELECTOR = "main.canvas";
const HEADER_SELECTOR = "body > header";

type TrailDot = {
  id: number;
  x: number;
  y: number;
  color: string;
};

function fisherYatesShuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pointInRect(
  clientX: number,
  clientY: number,
  rect: DOMRect,
): boolean {
  return (
    clientX >= rect.left &&
    clientX <= rect.right &&
    clientY >= rect.top &&
    clientY <= rect.bottom
  );
}

function overPaintableSurface(clientX: number, clientY: number): boolean {
  const header = document.querySelector<HTMLElement>(HEADER_SELECTOR);
  const canvas = document.querySelector<HTMLElement>(CANVAS_SELECTOR);
  if (header && pointInRect(clientX, clientY, header.getBoundingClientRect())) {
    return true;
  }
  if (canvas && pointInRect(clientX, clientY, canvas.getBoundingClientRect())) {
    return true;
  }
  return false;
}

export function DotCursor() {
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);
  const [trail, setTrail] = useState<TrailDot[]>([]);
  const colorOrderRef = useRef<string[]>([]);
  const colorIndexRef = useRef(0);
  const trailColorRef = useRef<string>(CURSOR_PALETTE[0]);
  const trailRootRef = useRef<HTMLDivElement>(null);
  const dotIdRef = useRef(0);
  const lastDropRef = useRef(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !active) return;
    const root = trailRootRef.current;
    if (!root) return;

    const syncHeight = () => {
      root.style.minHeight = `${document.documentElement.scrollHeight}px`;
    };

    syncHeight();
    const ro = new ResizeObserver(syncHeight);
    ro.observe(document.body);
    window.addEventListener("resize", syncHeight);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", syncHeight);
    };
  }, [mounted, active, trail.length]);

  useEffect(() => {
    if (!mounted) return;

    const coarse = window.matchMedia("(pointer: coarse)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (coarse.matches || reduced.matches) return;

    const order = fisherYatesShuffle([...CURSOR_PALETTE]);
    colorOrderRef.current = order;
    colorIndexRef.current = Math.floor(Math.random() * order.length);
    trailColorRef.current =
      order[colorIndexRef.current] ?? CURSOR_PALETTE[0];
    setActive(true);

    const advanceTrailColor = () => {
      const palette = colorOrderRef.current;
      if (palette.length === 0) return;
      colorIndexRef.current = (colorIndexRef.current + 1) % palette.length;
      trailColorRef.current = palette[colorIndexRef.current]!;
    };

    const lifetimeTimers: number[] = [];

    const dropDot = (pageX: number, pageY: number) => {
      dotIdRef.current += 1;
      const id = dotIdRef.current;
      setTrail((prev) => [
        ...prev,
        {
          id,
          x: pageX,
          y: pageY,
          color: trailColorRef.current,
        },
      ]);
      advanceTrailColor();

      const timer = window.setTimeout(() => {
        setTrail((prev) => prev.filter((dot) => dot.id !== id));
      }, DOT_LIFETIME_MS);
      lifetimeTimers.push(timer);
    };

    const onMove = (event: MouseEvent) => {
      if (!overPaintableSurface(event.clientX, event.clientY)) return;

      const now = performance.now();
      if (now - lastDropRef.current < DROP_INTERVAL_MS) return;
      lastDropRef.current = now;

      dropDot(event.pageX, event.pageY);
    };

    window.addEventListener("mousemove", onMove);

    return () => {
      window.removeEventListener("mousemove", onMove);
      for (const timer of lifetimeTimers) {
        window.clearTimeout(timer);
      }
    };
  }, [mounted]);

  if (!mounted || !active) return null;

  return (
    <>
      <div ref={trailRootRef} className={styles.trailRoot} aria-hidden>
        {trail.map((dot) => (
          <span
            key={dot.id}
            className={styles.dot}
            style={{
              left: dot.x,
              top: dot.y,
              backgroundColor: dot.color,
            }}
          />
        ))}
      </div>
    </>
  );
}