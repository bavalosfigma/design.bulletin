"use client";

import { AlumniThankYouFlower } from "@/components/AlumniThankYouFlower";
import { AlumniThankYouLegal } from "@/components/AlumniThankYouLegal";
import { AlumniThankYouNote } from "@/components/AlumniThankYouNote";
import homeStyles from "./HomeBody.module.css";

export function AlumniThankYouBand() {
  return (
    <div className={homeStyles.thankYouBand}>
      <div className={homeStyles.thankYouFlowerCell}>
        <AlumniThankYouFlower />
      </div>
      <div className={homeStyles.thankYouNoteCell}>
        <AlumniThankYouNote />
      </div>
      <AlumniThankYouLegal />
    </div>
  );
}