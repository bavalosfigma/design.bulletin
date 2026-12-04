"use client";

import { useEffect } from "react";
import { useBulletinPreferences } from "@/components/BulletinPreferences";
import { isEditableTarget } from "@/lib/keyboard";

export function GridOverlay() {
  const { isGraphicOn, toggleGraphic } = useBulletinPreferences();
  const visible = isGraphicOn("layoutGrid");

  useEffect(() => {
    document.documentElement.dataset.gridVisible = visible ? "true" : "false";
  }, [visible]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "g" && event.key !== "G") return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isEditableTarget(event.target)) return;
      event.preventDefault();
      toggleGraphic("layoutGrid");
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggleGraphic]);

  return (
    <div className="grid-overlay bulletin-layout-grid" aria-hidden>
      {Array.from({ length: 12 }, (_, index) => (
        <div key={index} className="grid-overlay__col" />
      ))}
    </div>
  );
}