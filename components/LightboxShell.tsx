"use client";

import type { KeyboardEvent, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { LightboxCloseButton } from "@/components/LightboxCloseButton";
import { useDialogScrollbarGutter } from "@/lib/useDialogScrollbarGutter";
import { useScrollLock } from "@/lib/useScrollLock";
import styles from "./ImageLightbox.module.css";

type LightboxShellProps = {
  open: boolean;
  onClose: () => void;
  ariaLabel: string;
  onKeyDown?: (event: KeyboardEvent<HTMLDivElement>) => void;
  children: ReactNode;
};

/** Fixed layer over the homepage. Gallery and articles both render inside it. */
export function LightboxShell({
  open,
  onClose,
  ariaLabel,
  onKeyDown,
  children,
}: LightboxShellProps) {
  const [mounted, setMounted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useScrollLock(open);
  useDialogScrollbarGutter(open, scrollRef);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus({ preventScroll: true });

    const onEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      onClose();
    };

    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [open, onClose]);

  if (!mounted || !open) return null;

  return createPortal(
    <div
      className={styles.lightbox}
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      onKeyDown={onKeyDown}
    >
      <div ref={scrollRef} className={styles.lightboxScroll}>
        {children}
      </div>
      <LightboxCloseButton closeRef={closeRef} onClose={onClose} />
    </div>,
    document.documentElement,
  );
}
