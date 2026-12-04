"use client";

import { useEffect, useRef, useState } from "react";
import { withBasePath } from "@/lib/withBasePath";
import styles from "./ArticleCornerVideo.module.css";

const VIDEO_SRC = "/videos/testvideo.mov";
const EXPAND_SCALE = 3;

export function ArticleCornerVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [blinkDismissed, setBlinkDismissed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (expanded) {
      video.loop = false;
      video.muted = false;
      video.controls = true;
      video.currentTime = 0;
      void video.play().catch(() => {
        video.muted = true;
        void video.play();
      });
    } else {
      video.pause();
      video.controls = false;
      video.muted = true;
      video.loop = true;
      video.currentTime = 0;
      void video.play().catch(() => {});
    }
  }, [expanded]);

  const toggle = () => {
    setBlinkDismissed(true);
    setExpanded((open) => !open);
  };

  return (
    <div className={styles.stack}>
      <div
        className={[styles.unit, expanded ? styles.unitExpanded : null]
          .filter(Boolean)
          .join(" ")}
      >
        <button
          type="button"
          className={[
            styles.toggle,
            blinkDismissed ? styles.toggleEngaged : null,
          ]
            .filter(Boolean)
            .join(" ")}
          onClick={toggle}
        >
          <span className={styles.toggleDot} aria-hidden />
          <span>{expanded ? "Stop walkthrough" : "Watch walkthrough"}</span>
        </button>
        <div
          className={[
            styles.videoFrame,
            expanded ? styles.videoFrameExpanded : null,
          ]
            .filter(Boolean)
            .join(" ")}
          style={
            { "--expand-scale": EXPAND_SCALE } as React.CSSProperties
          }
        >
          <video
            ref={videoRef}
            className={styles.video}
            src={withBasePath(VIDEO_SRC)}
            muted
            loop
            autoPlay
            playsInline
            preload="metadata"
          />
        </div>
      </div>
    </div>
  );
}