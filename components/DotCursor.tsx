"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useBulletinPreferences } from "@/components/BulletinPreferences";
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
const GRAY_DROP_INTERVAL_MS = 72;
const DOT_LIFETIME_MS = 5000;
const GRAY_DOT_LIFETIME_MS = 9000;
const CANVAS_SELECTOR = "main.canvas";
const HEADER_SELECTOR = "body > header";
const GRAY_CANVAS_SELECTOR = "[data-gray-dot-canvas]";

type TrailDot = {
  id: number;
  x: number;
  y: number;
  relX?: number;
  relY?: number;
  color: string;
  onGrayCanvas: boolean;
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

function overGrayCanvas(clientX: number, clientY: number): boolean {
  const gray = document.querySelector<HTMLElement>(GRAY_CANVAS_SELECTOR);
  return (
    gray !== null &&
    pointInRect(clientX, clientY, gray.getBoundingClientRect())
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
  const { isGraphicOn } = useBulletinPreferences();
  const galleryDotTrail = isGraphicOn("galleryDotTrail");
  const grayCanvasDots = isGraphicOn("grayCanvasDots");
  const galleryDotTrailRef = useRef(galleryDotTrail);
  const grayCanvasDotsRef = useRef(grayCanvasDots);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);
  const [trail, setTrail] = useState<TrailDot[]>([]);
  const colorOrderRef = useRef<string[]>([]);
  const colorIndexRef = useRef(0);
  const trailColorRef = useRef<string>(CURSOR_PALETTE[0]);
  const trailRootRef = useRef<HTMLDivElement>(null);
  const dotIdRef = useRef(0);
  const lastDropRef = useRef(0);
  const lastGrayDropRef = useRef(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    galleryDotTrailRef.current = galleryDotTrail;
  }, [galleryDotTrail]);

  useEffect(() => {
    grayCanvasDotsRef.current = grayCanvasDots;
  }, [grayCanvasDots]);

  useEffect(() => {
    if (!galleryDotTrail) {
      setTrail((prev) => prev.filter((dot) => dot.onGrayCanvas));
    }
  }, [galleryDotTrail]);

  useEffect(() => {
    if (!grayCanvasDots) {
      setTrail((prev) => prev.filter((dot) => !dot.onGrayCanvas));
    }
  }, [grayCanvasDots]);

  useEffect(() => {
    if (!galleryDotTrail || !mounted || !active) return;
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
  }, [galleryDotTrail, mounted, active, trail.length]);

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

    const dropDot = (
      pageX: number,
      pageY: number,
      clientX: number,
      clientY: number,
      onGrayCanvas: boolean,
    ) => {
      dotIdRef.current += 1;
      const id = dotIdRef.current;
      let relX: number | undefined;
      let relY: number | undefined;

      if (onGrayCanvas) {
        const gray = document.querySelector<HTMLElement>(GRAY_CANVAS_SELECTOR);
        if (gray) {
          const rect = gray.getBoundingClientRect();
          relX = clientX - rect.left;
          relY = clientY - rect.top;
        }
      }

      setTrail((prev) => [
        ...prev,
        {
          id,
          x: pageX,
          y: pageY,
          relX,
          relY,
          color: trailColorRef.current,
          onGrayCanvas,
        },
      ]);
      advanceTrailColor();

      const lifetime = onGrayCanvas ? GRAY_DOT_LIFETIME_MS : DOT_LIFETIME_MS;
      const timer = window.setTimeout(() => {
        setTrail((prev) => prev.filter((dot) => dot.id !== id));
      }, lifetime);
      lifetimeTimers.push(timer);
    };

    const onMove = (event: MouseEvent) => {
      const onGray =
        grayCanvasDotsRef.current &&
        overGrayCanvas(event.clientX, event.clientY);
      const onGallery =
        galleryDotTrailRef.current &&
        overPaintableSurface(event.clientX, event.clientY) &&
        !onGray;

      if (!onGray && !onGallery) return;

      const now = performance.now();
      const interval = onGray ? GRAY_DROP_INTERVAL_MS : DROP_INTERVAL_MS;
      const lastRef = onGray ? lastGrayDropRef : lastDropRef;

      if (now - lastRef.current < interval) return;
      lastRef.current = now;
      if (!onGray) lastDropRef.current = now;

      dropDot(event.pageX, event.pageY, event.clientX, event.clientY, onGray);
    };

    window.addEventListener("mousemove", onMove);

    return () => {
      window.removeEventListener("mousemove", onMove);
      for (const timer of lifetimeTimers) {
        window.clearTimeout(timer);
      }
    };
  }, [mounted]);

  const [grayHost, setGrayHost] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (!mounted) return;
    const syncGrayHost = () => {
      setGrayHost(document.querySelector<HTMLElement>(GRAY_CANVAS_SELECTOR));
    };
    syncGrayHost();
    const ro = new ResizeObserver(syncGrayHost);
    ro.observe(document.body);
    return () => ro.disconnect();
  }, [mounted]);

  if (!mounted || !active) return null;

  const canvasDots = trail.filter((dot) => !dot.onGrayCanvas);
  const grayDots = trail.filter(
    (dot) => dot.onGrayCanvas && dot.relX !== undefined && dot.relY !== undefined,
  );

  return (
    <>
      {galleryDotTrail ? (
        <div ref={trailRootRef} className={styles.trailRoot} aria-hidden>
          {canvasDots.map((dot) => (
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
      ) : null}
      {grayCanvasDots && grayHost
        ? createPortal(
            <>
              {grayDots.map((dot) => (
                <span
                  key={dot.id}
                  className={styles.dotOnGrayCanvas}
                  style={{
                    left: dot.relX,
                    top: dot.relY,
                    backgroundColor: dot.color,
                  }}
                />
              ))}
            </>,
            grayHost,
          )
        : null}
    </>
  );
}