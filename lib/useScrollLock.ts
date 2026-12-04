import { useLayoutEffect } from "react";
import { getScrollLockGutter } from "@/lib/measureScrollbarWidth";

export function useScrollLock(locked: boolean) {
  useLayoutEffect(() => {
    if (!locked) return;

    const html = document.documentElement;
    const body = document.body;
    const scrollY = window.scrollY;
    const gutter = getScrollLockGutter();

    const prev = {
      htmlOverflow: html.style.overflow,
      htmlHeight: html.style.height,
      bodyOverflow: body.style.overflow,
      bodyHeight: body.style.height,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyLeft: body.style.left,
      bodyRight: body.style.right,
      bodyWidth: body.style.width,
      bodyPaddingRight: body.style.paddingRight,
      htmlOverscroll: html.style.overscrollBehavior,
    };

    body.dataset.lightboxOpen = "";

    const pageHeight = Math.max(
      body.scrollHeight,
      html.scrollHeight,
      body.offsetHeight,
    );

    html.style.overflow = "hidden";
    html.style.overscrollBehavior = "none";
    html.style.height = "auto";
    body.style.overflow = "visible";
    body.style.height = `${pageHeight}px`;
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";

    if (gutter > 0) {
      body.style.paddingRight = `${gutter}px`;
      html.style.setProperty("--scroll-lock-gutter", `${gutter}px`);
    }

    return () => {
      html.style.overflow = prev.htmlOverflow;
      html.style.height = prev.htmlHeight;
      body.style.overflow = prev.bodyOverflow;
      body.style.height = prev.bodyHeight;
      html.style.overscrollBehavior = prev.htmlOverscroll;
      body.style.position = prev.bodyPosition;
      body.style.top = prev.bodyTop;
      body.style.left = prev.bodyLeft;
      body.style.right = prev.bodyRight;
      body.style.width = prev.bodyWidth;
      body.style.paddingRight = prev.bodyPaddingRight;
      html.style.removeProperty("--scroll-lock-gutter");
      delete body.dataset.lightboxOpen;
      window.scrollTo(0, scrollY);
    };
  }, [locked]);
}