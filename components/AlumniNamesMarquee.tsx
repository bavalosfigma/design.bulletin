"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ALUMNI_CONTRIBUTOR_NAMES,
  shuffleNames,
} from "@/lib/alumniContributorNames";
import styles from "./AlumniNamesMarquee.module.css";

export function AlumniNamesMarquee({
  creditsActive = false,
}: {
  creditsActive?: boolean;
}) {
  const [seed, setSeed] = useState(0);

  useEffect(() => {
    setSeed((value) => value + 1);
  }, []);

  const label = useMemo(() => {
    return shuffleNames(ALUMNI_CONTRIBUTOR_NAMES).join("   ·   ");
  }, [seed]);

  if (!label) {
    return null;
  }

  return (
    <div className={styles.strip}>
      <div className={styles.row}>
        <div
          key={seed}
          className={`${styles.track} ${creditsActive ? styles.trackActive : ""}`}
        >
          <span className={styles.trackChunk}>{label}</span>
        </div>
      </div>
    </div>
  );
}