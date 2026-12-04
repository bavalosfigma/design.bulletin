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

const DROP_INTERVAL_MS = 72;
const DOT_LIFETIME_MS = 9000;
const FOOTER_DOT_CANVAS_SELECTOR = "[data-gray-dot-canvas]";

type TrailDot = {
  id: number;
  relX: number;
  relY: number;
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

function overFooterDotCanvas(clientX: number, clientY: number): boolean {
  const footer = document.querySelector<HTMLElement>(FOOTER_DOT_CANVAS_SELECTOR);
  return (
    footer !== null &&
    pointInRect(clientX, clientY, footer.getBoundingClientRect())
  );
}

export function DotCursor() {
  const { isGraphicOn } = useBulletinPreferences();
  const footerDots = isGraphicOn("grayCanvasDots");
  const footerDotsRef = useRef(footerDots);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);
  const [trail, setTrail] = useState<TrailDot[]>([]);
  const colorOrderRef = useRef<string[]>([]);
  const colorIndexRef = useRef(0);
  const trailColorRef = useRef<string>(CURSOR_PALETTE[0]);
  const dotIdRef = useRef(0);
  const lastDropRef = useRef(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    footerDotsRef.current = footerDots;
  }, [footerDots]);

  useEffect(() => {
    if (!footerDots) {
      setTrail([]);
    }
  }, [footerDots]);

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

    const dropDot = (clientX: number, clientY: number) => {
      const footer = document.querySelector<HTMLElement>(FOOTER_DOT_CANVAS_SELECTOR);
      if (!footer) return;

      const rect = footer.getBoundingClientRect();
      dotIdRef.current += 1;
      const id = dotIdRef.current;

      setTrail((prev) => [
        ...prev,
        {
          id,
          relX: clientX - rect.left,
          relY: clientY - rect.top,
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
      if (!footerDotsRef.current) return;
      if (!overFooterDotCanvas(event.clientX, event.clientY)) return;

      const now = performance.now();
      if (now - lastDropRef.current < DROP_INTERVAL_MS) return;
      lastDropRef.current = now;

      dropDot(event.clientX, event.clientY);
    };

    window.addEventListener("mousemove", onMove);

    return () => {
      window.removeEventListener("mousemove", onMove);
      for (const timer of lifetimeTimers) {
        window.clearTimeout(timer);
      }
    };
  }, [mounted]);

  const [footerHost, setFooterHost] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (!mounted) return;
    const syncFooterHost = () => {
      const host = document.querySelector<HTMLElement>(FOOTER_DOT_CANVAS_SELECTOR);
      setFooterHost(host);
      if (!host) {
        setTrail([]);
      }
    };
    syncFooterHost();
    const ro = new ResizeObserver(syncFooterHost);
    ro.observe(document.body);
    const mo = new MutationObserver(syncFooterHost);
    mo.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-gray-dot-canvas"],
    });
    return () => {
      ro.disconnect();
      mo.disconnect();
    };
  }, [mounted]);

  if (!mounted || !active || !footerDots || !footerHost) return null;

  return createPortal(
    <>
      {trail.map((dot) => (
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
    footerHost,
  );
}