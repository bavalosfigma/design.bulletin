"use client";

import { useState } from "react";
import { TeamNamesLightbox } from "@/components/TeamNamesLightbox";

export function TeamLink({ className }: { className: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={className}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        Team
      </button>
      <TeamNamesLightbox open={open} onClose={() => setOpen(false)} />
    </>
  );
}
