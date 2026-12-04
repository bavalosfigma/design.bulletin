"use client";

import { useEffect, useState } from "react";
import { AlumniNamesMarquee } from "@/components/AlumniNamesMarquee";
import homeStyles from "./HomeBody.module.css";

const BAND_GROW_MS = 550;

export function AlumniMarqueeBand() {
  const [creditsActive, setCreditsActive] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = reduced ? 0 : BAND_GROW_MS;
    const timer = window.setTimeout(() => setCreditsActive(true), delay);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className={homeStyles.alumniMarqueeBand}>
      <AlumniNamesMarquee creditsActive={creditsActive} />
    </div>
  );
}