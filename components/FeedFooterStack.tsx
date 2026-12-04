"use client";

import type { ReactNode } from "react";
import { AlumniMarqueeBand } from "@/components/AlumniMarqueeBand";
import { useAlumniMarquee } from "@/components/AlumniMarqueeContext";
import { CreditsKaraoke } from "@/components/CreditsKaraoke";
import homeStyles from "./HomeBody.module.css";

export function FeedFooterStack({ children }: { children: ReactNode }) {
  const { marqueeOpen } = useAlumniMarquee();

  return (
    <div className={homeStyles.feedFooterStack}>
      {marqueeOpen ? (
        <div
          className={homeStyles.alumniMarqueeDock}
          role="region"
          aria-label="Contributors"
        >
          <AlumniMarqueeBand />
        </div>
      ) : null}
      <CreditsKaraoke />
      {children}
    </div>
  );
}