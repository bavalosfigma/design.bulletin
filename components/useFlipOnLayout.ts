"use client";

import {
  useCallback,
  useLayoutEffect,
  useRef,
  type RefObject,
} from "react";

const FLIP_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";
const FLIP_DURATION_MS = 520;

type Rect = { top: number; left: number; width: number; height: number };

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useFlipOnLayout(itemIds: string[]) {
  const refs = useRef<Map<string, HTMLDivElement>>(new Map());
  const prevRects = useRef<Map<string, Rect> | null>(null);
  const enteringIds = useRef<Set<string>>(new Set());

  const setRef = useCallback((id: string, el: HTMLDivElement | null) => {
    if (el) refs.current.set(id, el);
    else refs.current.delete(id);
  }, []);

  const captureBeforeUpdate = useCallback(() => {
    const map = new Map<string, Rect>();
    for (const [id, el] of refs.current) {
      const r = el.getBoundingClientRect();
      map.set(id, {
        top: r.top,
        left: r.left,
        width: r.width,
        height: r.height,
      });
    }
    prevRects.current = map;
  }, []);

  const markEntering = useCallback((ids: string[]) => {
    for (const id of ids) enteringIds.current.add(id);
  }, []);

  useLayoutEffect(() => {
    const before = prevRects.current;
    prevRects.current = null;
    if (!before || prefersReducedMotion()) {
      enteringIds.current.clear();
      return;
    }

    const entering = enteringIds.current;
    enteringIds.current = new Set();

    for (const id of itemIds) {
      const el = refs.current.get(id);
      const was = before.get(id);
      if (!el) continue;

      const after = el.getBoundingClientRect();
      const dx = was ? was.left - after.left : 0;
      const dy = was ? was.top - after.top : 0;
      const isEnter = !was || entering.has(id);

      if (isEnter && !was) {
        el.style.opacity = "0";
        el.style.transform = "translateY(-12px)";
        el.style.transition = `opacity ${FLIP_DURATION_MS}ms ${FLIP_EASING}, transform ${FLIP_DURATION_MS}ms ${FLIP_EASING}`;
        requestAnimationFrame(() => {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
        });
        const clearEnter = () => {
          el.style.transition = "";
          el.style.opacity = "";
          el.style.transform = "";
          el.removeEventListener("transitionend", clearEnter);
        };
        el.addEventListener("transitionend", clearEnter);
        continue;
      }

      if (dx === 0 && dy === 0) continue;

      el.style.transition = "none";
      el.style.transform = `translate(${dx}px, ${dy}px)`;

      requestAnimationFrame(() => {
        el.style.transition = `transform ${FLIP_DURATION_MS}ms ${FLIP_EASING}`;
        el.style.transform = "translate(0, 0)";
      });

      const onEnd = (e: TransitionEvent) => {
        if (e.propertyName !== "transform") return;
        el.style.transition = "";
        el.style.transform = "";
        el.removeEventListener("transitionend", onEnd);
      };
      el.addEventListener("transitionend", onEnd);
    }
  }, [itemIds]);

  return { setRef, captureBeforeUpdate, markEntering } as const;
}

export type FeedItemRef = RefObject<HTMLDivElement | null>;