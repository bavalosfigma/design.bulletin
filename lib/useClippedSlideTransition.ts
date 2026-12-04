"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type ClippedSlideAnim = {
  from: number;
  to: number;
  direction: 1 | -1;
  run: boolean;
};

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useClippedSlideTransition(initialIndex: number, active = true) {
  const [index, setIndex] = useState(initialIndex);
  const [anim, setAnim] = useState<ClippedSlideAnim | null>(null);
  const lockedRef = useRef(false);
  const indexRef = useRef(index);

  indexRef.current = index;

  useEffect(() => {
    if (!active) return;
    setIndex(initialIndex);
    setAnim(null);
    lockedRef.current = false;
  }, [initialIndex, active]);

  useEffect(() => {
    if (!anim || anim.run) return;

    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setAnim((current) => (current ? { ...current, run: true } : null));
      });
    });

    return () => cancelAnimationFrame(frame);
  }, [anim]);

  const requestTransition = useCallback((to: number, direction: 1 | -1) => {
    if (lockedRef.current) return false;
    if (to === indexRef.current) return false;

    if (prefersReducedMotion()) {
      setIndex(to);
      return true;
    }

    lockedRef.current = true;
    setAnim({
      from: indexRef.current,
      to,
      direction,
      run: false,
    });
    return true;
  }, []);

  const onTrackTransitionEnd = useCallback(
    (event: React.TransitionEvent<HTMLDivElement>) => {
      if (event.target !== event.currentTarget) return;
      if (event.propertyName !== "transform") return;

      setAnim((current) => {
        if (!current?.run) return current;
        setIndex(current.to);
        lockedRef.current = false;
        return null;
      });
    },
    [],
  );

  return {
    index,
    anim,
    requestTransition,
    onTrackTransitionEnd,
  };
}