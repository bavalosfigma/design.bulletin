"use client";

import { LightboxShell } from "@/components/LightboxShell";
import { TeamKaraokePanel } from "@/components/TeamKaraokePanel";
import { getTeamKaraoke } from "@/lib/teamKaraoke";
import { TEAM_NAMES } from "@/lib/teamNames";
import { useState } from "react";
import lightboxStyles from "./ImageLightbox.module.css";
import styles from "./TeamNamesLightbox.module.css";

export function TeamNamesLightbox({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [activeMember, setActiveMember] = useState<string | null>(null);

  const handleClose = () => {
    setActiveMember(null);
    onClose();
  };

  const activePick = activeMember ? getTeamKaraoke(activeMember) : undefined;
  const showPlayer = Boolean(activeMember && activePick);
  const ariaLabel = activeMember
    ? `${activeMember} — karaoke`
    : "Team";

  return (
    <LightboxShell
      open={open}
      onClose={handleClose}
      ariaLabel={ariaLabel}
      overlay="white"
    >
      <div
        className={[
          lightboxStyles.page,
          showPlayer ? styles.pageWithPlayer : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div className={styles.listColumn}>
          <ul className={styles.list}>
            {TEAM_NAMES.map((name) => {
              const pick = getTeamKaraoke(name);
              const isActive = name === activeMember;
              return (
                <li key={name}>
                  <button
                    type="button"
                    className={[
                      styles.nameButton,
                      isActive ? styles.nameButtonActive : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    onClick={() => setActiveMember(name)}
                    aria-pressed={isActive}
                    aria-label={
                      pick
                        ? `${name} — ${pick.title} on CC Karaoke`
                        : `${name} — karaoke`
                    }
                  >
                    {name}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        {showPlayer && activeMember && activePick ? (
          <TeamKaraokePanel memberName={activeMember} pick={activePick} />
        ) : null}
      </div>
    </LightboxShell>
  );
}