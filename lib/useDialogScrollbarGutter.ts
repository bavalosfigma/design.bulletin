import { useLayoutEffect, type RefObject } from "react";

const VAR = "--lightbox-scrollbar-gutter";

/** Publishes the lightbox scroll region's classic scrollbar width for close alignment. */
export function useDialogScrollbarGutter(
  open: boolean,
  scrollRef: RefObject<HTMLElement | null>,
) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (!open) {
      root.style.removeProperty(VAR);
      return;
    }

    const scrollEl = scrollRef.current;
    if (!scrollEl) return;

    const update = () => {
      const gutter = Math.max(0, scrollEl.offsetWidth - scrollEl.clientWidth);
      if (gutter > 0) {
        root.style.setProperty(VAR, `${gutter}px`);
      } else {
        root.style.removeProperty(VAR);
      }
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(scrollEl);

    return () => {
      observer.disconnect();
      root.style.removeProperty(VAR);
    };
  }, [open, scrollRef]);
}