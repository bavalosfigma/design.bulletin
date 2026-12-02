import { BulletinImageCard } from "@/components/BulletinImageCard";
import { GreenDotsArt } from "@/components/GreenDotsArt";
import { PurpleDotsArt } from "@/components/PurpleDotsArt";
import { MultiplayerCursor } from "@/components/MultiplayerCursor";
import styles from "./HomeBody.module.css";

const caption =
  "Lorem ipsum dolor sit amet consectetur. Ullamcorper mi pretium leo id sit.";

export function HomeBody() {
  return (
    <div className={styles.root}>
      <div className={styles.recentMeta}>
        <p className={styles.mono}>Recently added</p>
        <p className={`${styles.mono} ${styles.recentMetaUpdated}`}>
          Updated Dec 12, 2026
        </p>
      </div>

      <BulletinImageCard
        className={styles.makerWeek}
        label="Maker Week"
        accent="neonGreen"
        image={{
          src: "/images/maker-week.png",
          alt: "Maker Week playbook cover",
          width: 886,
          height: 1014,
          className: styles.coverImage,
        }}
        caption={caption}
      />

      <GreenDotsArt className={styles.greenArt} />

      <BulletinImageCard
        className={styles.configCard}
        label="Config"
        accent="periwinkle"
        figureClassName={styles.configFigure}
        image={{
          src: "/images/config-photo.png",
          alt: "Curved blue structure at Config",
          width: 282,
          height: 410,
          className: styles.configPhoto,
        }}
        caption={caption}
      />

      <BulletinImageCard
        className={styles.offsiteCard}
        label="Team offsite"
        accent="orange"
        yearItalic
        icon={{
          src: "/images/team-offsite-icon.svg",
          width: 10,
          height: 10,
        }}
        figureClassName={styles.offsiteFigure}
        image={{
          src: "/images/team-offsite.png",
          alt: "Team working together outdoors",
          width: 221,
          height: 315,
          className: styles.offsitePhoto,
        }}
        caption={
          <>
            {caption} {caption}
          </>
        }
      />

      <section className={styles.behindSection}>
        <div className={styles.sectionLabel}>
          <span
            className={styles.sectionDot}
            style={{ background: "var(--orange)" }}
          />
          <span className={styles.sectionLabelText}>Behind the scenes</span>
        </div>
        <h1 className={styles.displayTitle}>
          Behind the double click rate
        </h1>
        <MultiplayerCursor
          name="Billy"
          variant="blue"
          className={styles.sectionCursor}
          animate={false}
        />
      </section>

      <PurpleDotsArt className={styles.purpleArt} />

      <BulletinImageCard
        className={styles.figmaMerch}
        label="Figma merch"
        accent="neonGreen"
        figureClassName={styles.merchFigure}
        image={{
          src: "/images/figma-merch.png",
          alt: "Painting the Figma merch mural",
          width: 458,
          height: 458,
          className: styles.merchImage,
        }}
        caption={caption}
      />

      <BulletinImageCard
        className={styles.configMerch}
        label="Config merch"
        accent="periwinkle"
        figureClassName={styles.configMerchFigure}
        image={{
          src: "/images/config-merch.png",
          alt: "Config branded hat",
          width: 216,
          height: 216,
          className: styles.configMerchImage,
        }}
        caption={caption}
      />

      <section className={styles.walkthroughSection}>
        <div className={styles.sectionLabel}>
          <span
            className={styles.sectionDot}
            style={{ background: "var(--hot-red)" }}
          />
          <span className={styles.sectionLabelText}>Walkthrough</span>
        </div>
        <h2 className={styles.displayTitle}>
          How Config gets designed start to finish
        </h2>
        <MultiplayerCursor
          name="Maria"
          variant="green"
          className={styles.sectionCursor}
          animate={false}
        />
      </section>
    </div>
  );
}