"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ALUMNI_CONTRIBUTOR_NAMES,
  shuffleNames,
} from "@/lib/alumniContributorNames";
import styles from "./AlumniNamesMarquee.module.css";

export function AlumniNamesMarquee() {
  const [seed, setSeed] = useState(0);

  useEffect(() => {
    setSeed((value) => value + 1);
  }, []);

  const label = useMemo(
    () => shuffleNames(ALUMNI_CONTRIBUTOR_NAMES).join("   ·   "),
    [seed],
  );

  if (!label) {
    return null;
  }

  return (
    <div className={styles.marquee}>
      <div key={seed} className={styles.track}>
        {label}
      </div>
    </div>
  );
}
