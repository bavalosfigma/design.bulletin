"use client";

import { Agentation } from "agentation";
import { useEffect, useState } from "react";
import { isEditableTarget } from "@/lib/keyboard";

const DEV_TOOLS_ATTR = "data-design-dev-tools";

function setDevToolsVisible(visible: boolean) {
  document.documentElement.setAttribute(
    DEV_TOOLS_ATTR,
    visible ? "visible" : "hidden",
  );
}

export function DevDesignTools() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;
    setDevToolsVisible(visible);
  }, [visible]);

  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "a" && event.key !== "A") return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isEditableTarget(event.target)) return;
      event.preventDefault();
      setVisible((on) => !on);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (process.env.NODE_ENV !== "development" || !visible) {
    return null;
  }

  return <Agentation appName="Design Bulletin" />;
}