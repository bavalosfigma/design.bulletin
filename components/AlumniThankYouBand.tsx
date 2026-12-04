"use client";

import { AlumniThankYouNote } from "@/components/AlumniThankYouNote";
import homeStyles from "./HomeBody.module.css";

export function AlumniThankYouBand() {
  return (
    <div className={homeStyles.thankYouBand}>
      <AlumniThankYouNote />
    </div>
  );
}