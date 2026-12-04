"use client";

import {
  CC_KARAOKE_CHANNEL_URL,
  type TeamKaraokePick,
} from "@/lib/teamKaraoke";
import styles from "./TeamKaraokePanel.module.css";

type TeamKaraokePanelProps = {
  memberName: string;
  pick: TeamKaraokePick;
};

export function TeamKaraokePanel({ memberName, pick }: TeamKaraokePanelProps) {
  const embedSrc = `https://www.youtube-nocookie.com/embed/${pick.videoId}?rel=0&modestbranding=1`;

  return (
    <aside className={styles.root} aria-label={`Karaoke for ${memberName}`}>
      <header className={styles.header}>
        <p className={styles.member}>{memberName}</p>
        <h2 className={styles.song}>{pick.title}</h2>
      </header>
      <div className={styles.videoWrap}>
        <iframe
          className={styles.video}
          src={embedSrc}
          title={`${pick.title} — CC Karaoke for ${memberName}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      <p className={styles.meta}>
        <a href={pick.watchUrl} target="_blank" rel="noopener noreferrer">
          Watch on YouTube
        </a>
        <span aria-hidden> · </span>
        Karaoke by{" "}
        <a href={CC_KARAOKE_CHANNEL_URL} target="_blank" rel="noopener noreferrer">
          CC Karaoke
        </a>
      </p>
    </aside>
  );
}