"use client";

import type { ClippedSlideAnim } from "@/lib/useClippedSlideTransition";
import clipStyles from "./ClippedSlideRail.module.css";

type ClippedSlideRailProps = {
  anim: ClippedSlideAnim | null;
  index: number;
  paneClassName?: string;
  clipClassName?: string;
  renderPane: (slideIndex: number) => React.ReactNode;
  slideKey: (slideIndex: number) => string;
  onTrackTransitionEnd: (event: React.TransitionEvent<HTMLDivElement>) => void;
};

export function ClippedSlideRail({
  anim,
  index,
  paneClassName,
  clipClassName,
  renderPane,
  slideKey,
  onTrackTransitionEnd,
}: ClippedSlideRailProps) {
  if (!anim) {
    return (
      <div className={[clipStyles.clip, clipClassName].filter(Boolean).join(" ")}>
        <div className={clipStyles.track}>
          <div className={[clipStyles.pane, paneClassName].filter(Boolean).join(" ")}>
            {renderPane(index)}
          </div>
        </div>
      </div>
    );
  }

  const fromPane = renderPane(anim.from);
  const toPane = renderPane(anim.to);
  const panes =
    anim.direction === 1 ? [fromPane, toPane] : [toPane, fromPane];
  const keys =
    anim.direction === 1
      ? [slideKey(anim.from), slideKey(anim.to)]
      : [slideKey(anim.to), slideKey(anim.from)];

  return (
    <div className={[clipStyles.clip, clipClassName].filter(Boolean).join(" ")}>
      <div
        className={[
          clipStyles.track,
          clipStyles.trackDual,
          anim.direction === 1 ? clipStyles.trackNext : clipStyles.trackPrev,
          anim.run ? clipStyles.trackRun : null,
        ]
          .filter(Boolean)
          .join(" ")}
        onTransitionEnd={onTrackTransitionEnd}
      >
        {panes.map((pane, i) => (
          <div
            key={keys[i]}
            className={[clipStyles.pane, paneClassName].filter(Boolean).join(" ")}
          >
            {pane}
          </div>
        ))}
      </div>
    </div>
  );
}