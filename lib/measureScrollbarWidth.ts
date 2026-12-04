/** Layout width of a classic scrollbar (0 on some overlay-scrollbar UIs). */
export function measureScrollbarWidth(): number {
  if (typeof document === "undefined") return 0;

  const outer = document.createElement("div");
  outer.style.visibility = "hidden";
  outer.style.overflow = "scroll";
  outer.style.width = "100px";
  outer.style.height = "100px";
  outer.style.position = "absolute";
  outer.style.top = "-9999px";
  document.body.appendChild(outer);

  const width = outer.offsetWidth - outer.clientWidth;
  outer.remove();
  return width;
}

/** Width to reserve so locking scroll does not shift horizontal layout. */
export function getScrollLockGutter(): number {
  if (typeof window === "undefined") return 0;

  const html = document.documentElement;
  const fromViewport = window.innerWidth - html.clientWidth;
  return Math.max(fromViewport, measureScrollbarWidth());
}