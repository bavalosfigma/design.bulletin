"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent as ReactPointerEvent,
} from "react";
import styles from "./DraggableBrandLogo.module.css";

const LINES = ["Figma", "Design Dept"] as const;
const RETURN_HOME_DELAY_MS = 4_000;

type LetterFont = "primary" | "nail";

type LetterMeta = {
  id: string;
  char: string;
  font: LetterFont;
};

type DraggableLetter = LetterMeta & {
  x: number;
  y: number;
  width: number;
  height: number;
};

type DragSession = {
  id: string;
  pointerId: number;
  startPointerX: number;
  startPointerY: number;
  startX: number;
  startY: number;
};

function randomFont(): LetterFont {
  return Math.random() < 0.5 ? "primary" : "nail";
}

function buildInitialLetters(): LetterMeta[] {
  const letters: LetterMeta[] = [];
  let index = 0;
  for (const line of LINES) {
    for (const char of line) {
      if (char === " ") {
        continue;
      }
      letters.push({
        id: `brand-${index}`,
        char,
        font: randomFont(),
      });
      index += 1;
    }
  }
  return letters;
}

function subscribeNoop() {
  return () => {};
}

function getClientSnapshot() {
  return true;
}

function getServerSnapshot() {
  return false;
}

export function DraggableBrandLogo() {
  const isClient = useSyncExternalStore(
    subscribeNoop,
    getClientSnapshot,
    getServerSnapshot,
  );
  const letterMetaRef = useRef<LetterMeta[] | null>(null);
  if (isClient && letterMetaRef.current === null) {
    letterMetaRef.current = buildInitialLetters();
  }

  const containerRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<DragSession | null>(null);
  const returnHomeTimeoutsRef = useRef<
    Map<string, ReturnType<typeof setTimeout>>
  >(new Map());
  const homeByIdRef = useRef<Record<string, { x: number; y: number }>>({});
  const [letters, setLetters] = useState<DraggableLetter[] | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [easingHomeIds, setEasingHomeIds] = useState<Set<string>>(() => new Set());

  const letterMeta = letterMetaRef.current;

  useLayoutEffect(() => {
    if (!letterMeta) {
      return;
    }

    let cancelled = false;
    let resizeRaf = 0;

    const measureLayout = () => {
      const measureRoot = measureRef.current;
      const container = containerRef.current;
      if (!measureRoot || !container || cancelled) {
        return;
      }

      const containerRect = container.getBoundingClientRect();
      const spans =
        measureRoot.querySelectorAll<HTMLElement>("[data-brand-letter]");

      const measured: DraggableLetter[] = [];
      spans.forEach((span, index) => {
        const meta = letterMeta[index];
        if (!meta) {
          return;
        }
        const rect = span.getBoundingClientRect();
        measured.push({
          ...meta,
          x: rect.left - containerRect.left,
          y: rect.top - containerRect.top,
          width: rect.width,
          height: rect.height,
        });
      });

      homeByIdRef.current = Object.fromEntries(
        measured.map((letter) => [letter.id, { x: letter.x, y: letter.y }]),
      );
      setEasingHomeIds(new Set());
      setLetters(measured);
    };

    const scheduleMeasure = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        measureLayout();
      });
    };

    const run = async () => {
      if (typeof document !== "undefined" && document.fonts?.ready) {
        try {
          await document.fonts.ready;
        } catch {
          /* measure with fallback metrics */
        }
      }
      if (cancelled) {
        return;
      }
      measureLayout();
    };

    void run();

    const container = containerRef.current;
    const measureRoot = measureRef.current;
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => scheduleMeasure())
        : null;
    if (container) {
      resizeObserver?.observe(container);
    }
    if (measureRoot) {
      resizeObserver?.observe(measureRoot);
    }

    window.addEventListener("resize", scheduleMeasure, { passive: true });
    window.visualViewport?.addEventListener("resize", scheduleMeasure);

    return () => {
      cancelled = true;
      cancelAnimationFrame(resizeRaf);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", scheduleMeasure);
      window.visualViewport?.removeEventListener("resize", scheduleMeasure);
    };
  }, [letterMeta]);

  const clearReturnHomeTimer = (letterId: string) => {
    const timeout = returnHomeTimeoutsRef.current.get(letterId);
    if (timeout !== undefined) {
      clearTimeout(timeout);
      returnHomeTimeoutsRef.current.delete(letterId);
    }
  };

  const clearAllReturnHomeTimers = () => {
    for (const timeout of returnHomeTimeoutsRef.current.values()) {
      clearTimeout(timeout);
    }
    returnHomeTimeoutsRef.current.clear();
  };

  const returnLetterHome = (letterId: string) => {
    const origin = homeByIdRef.current[letterId];
    if (!origin) {
      return;
    }
    setEasingHomeIds((current) => {
      const next = new Set(current);
      next.add(letterId);
      return next;
    });
    setLetters((current) =>
      current?.map((letter) =>
        letter.id === letterId
          ? { ...letter, x: origin.x, y: origin.y }
          : letter,
      ) ?? null,
    );
  };

  const scheduleReturnHome = (letterId: string) => {
    clearReturnHomeTimer(letterId);
    const timeout = setTimeout(() => {
      returnHomeTimeoutsRef.current.delete(letterId);
      returnLetterHome(letterId);
    }, RETURN_HOME_DELAY_MS);
    returnHomeTimeoutsRef.current.set(letterId, timeout);
  };

  useEffect(() => {
    return () => {
      clearAllReturnHomeTimers();
    };
  }, []);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (
        target instanceof Element &&
        target.closest("[data-brand-draggable-letter]")
      ) {
        return;
      }
      setSelectedId(null);
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  const onLetterPointerDown = (
    event: ReactPointerEvent<HTMLSpanElement>,
    letter: DraggableLetter,
  ) => {
    event.preventDefault();
    event.stopPropagation();
    clearReturnHomeTimer(letter.id);
    setEasingHomeIds((current) => {
      if (!current.has(letter.id)) {
        return current;
      }
      const next = new Set(current);
      next.delete(letter.id);
      return next;
    });
    setSelectedId(letter.id);
    dragRef.current = {
      id: letter.id,
      pointerId: event.pointerId,
      startPointerX: event.clientX,
      startPointerY: event.clientY,
      startX: letter.x,
      startY: letter.y,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onLetterPointerMove = (event: ReactPointerEvent<HTMLSpanElement>) => {
    const session = dragRef.current;
    if (!session || session.pointerId !== event.pointerId) {
      return;
    }

    const dx = event.clientX - session.startPointerX;
    const dy = event.clientY - session.startPointerY;

    setLetters((current) => {
      if (!current) {
        return current;
      }
      return current.map((letter) => {
        if (letter.id !== session.id) {
          return letter;
        }
        return {
          ...letter,
          x: session.startX + dx,
          y: session.startY + dy,
        };
      });
    });
  };

  const onLetterPointerEnd = (event: ReactPointerEvent<HTMLSpanElement>) => {
    const session = dragRef.current;
    if (!session || session.pointerId !== event.pointerId) {
      return;
    }
    dragRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    scheduleReturnHome(session.id);
  };

  if (!isClient || !letterMeta) {
    return <div className={`${styles.canvas} ${styles.canvasPending}`} aria-hidden />;
  }

  let metaIndex = 0;

  return (
    <div
      ref={containerRef}
      className={[
        styles.canvas,
        letters ? styles.canvasReady : styles.canvasPending,
      ].join(" ")}
    >
      <div ref={measureRef} className={styles.measure} aria-hidden>
        {LINES.map((line) => (
          <div className={styles.measureLine} key={line}>
            {[...line].map((char, charIndex) => {
              if (char === " ") {
                return (
                  <span key={`${line}-${charIndex}`} className={styles.measureSpace}>
                    {" "}
                  </span>
                );
              }
              const meta = letterMeta[metaIndex];
              metaIndex += 1;
              const fontClass =
                meta?.font === "nail" ? styles.nail : styles.primary;
              return (
                <span
                  key={`${line}-${charIndex}`}
                  data-brand-letter
                  className={[styles.measureGlyph, fontClass].join(" ")}
                >
                  {char}
                </span>
              );
            })}
          </div>
        ))}
      </div>

      {letters
        ?.filter((letter) => !/\s/.test(letter.char))
        .map((letter) => (
          <span
            key={letter.id}
            data-brand-draggable-letter
            aria-hidden
            className={[
              styles.letter,
              letter.font === "primary" ? styles.primary : styles.nail,
              letter.id === selectedId ? styles.letterSelected : "",
              easingHomeIds.has(letter.id) ? styles.letterEasingHome : "",
            ]
              .filter(Boolean)
              .join(" ")}
            style={{
              left: letter.x,
              top: letter.y,
              width: letter.width,
              height: letter.height,
              zIndex: letter.id === selectedId ? 2 : 1,
            }}
            onPointerDown={(event) => onLetterPointerDown(event, letter)}
            onPointerMove={onLetterPointerMove}
            onPointerUp={onLetterPointerEnd}
            onPointerCancel={onLetterPointerEnd}
          >
            {letter.char}
          </span>
        ))}
    </div>
  );
}