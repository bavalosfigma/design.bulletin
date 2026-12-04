"use client";

import { useBulletinPreferences } from "@/components/BulletinPreferences";

export function HeaderGridOverlay() {
  const { isGraphicOn } = useBulletinPreferences();
  if (!isGraphicOn("headerGrid")) return null;

  return (
    <div
      className="header-grid-overlay bulletin-layout-grid bulletin-layout-grid-inset-x"
      aria-hidden
    >
      {Array.from({ length: 12 }, (_, index) => (
        <div key={index} className="header-grid-overlay__col" />
      ))}
    </div>
  );
}