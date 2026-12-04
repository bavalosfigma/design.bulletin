import Link from "next/link";
import { ArticleLightboxProvider } from "@/components/ArticleLightboxProvider";
import { ArticleLink } from "@/components/ArticleLink";
import { BulletinImageCard } from "@/components/BulletinImageCard";
import { BulletinHoverLightboxCard } from "@/components/BulletinHoverLightboxCard";
import { RandomNailText } from "@/components/RandomNailText";
import { GreenGraphicArt } from "@/components/GreenGraphicArt";
import { GoldGraphicArt } from "@/components/GoldGraphicArt";
import { PurpleGraphicArt } from "@/components/PurpleGraphicArt";
import { GreenNeonGraphicArt } from "@/components/GreenNeonGraphicArt";
import { PurpleDotsArt } from "@/components/PurpleDotsArt";
import { AlumniMarqueeProvider } from "@/components/AlumniMarqueeContext";
import { AlumniThankYouBand } from "@/components/AlumniThankYouBand";
import { FeedFooterStack } from "@/components/FeedFooterStack";
import { GrayCanvasFooter } from "@/components/GrayCanvasFooter";
import styles from "./HomeBody.module.css";

const caption =
  "Lorem ipsum dolor sit amet consectetur. Ullamcorper mi pretium leo id sit.";

export function HomeBody() {
  return (
    <ArticleLightboxProvider>
    <AlumniMarqueeProvider>
    <div className={styles.root} data-home-canvas>
      <BulletinHoverLightboxCard
        className={styles.makerWeek}
        label="Maker Week"
        accent="neonGreen"
        uploadedBy="Taryn"
        slides={[
          {
            src: "/images/maker-week.png",
            alt: "Maker Week playbook cover",
            width: 886,
            height: 1014,
          },
          {
            src: "/images/maker-week-carousel-3.jpg",
            alt: "Handmade crochet heart keychain on lavender",
            width: 768,
            height: 1024,
          },
          {
            src: "/images/maker-week-carousel-4.jpg",
            alt: "Team celebrating Maker Week in the office",
            width: 1024,
            height: 576,
          },
        ]}
        caption={caption}
      />

      <GreenGraphicArt className={styles.greenArt} />

      <BulletinHoverLightboxCard
        className={styles.configCard}
        label="Config"
        accent="periwinkle"
        stageClassName={styles.configCarouselStage}
        slides={[
          {
            src: "/images/config-photo.png",
            alt: "Curved blue structure at Config",
            width: 1100,
            height: 1400,
          },
          {
            src: "/images/config25-poster-wall.jpg",
            alt: "Config poster wall installation in a gallery",
            width: 804,
            height: 1024,
          },
          {
            src: "/images/config25-inflatables.jpg",
            alt: "Colorful inflatable sculptures suspended indoors at Config",
            width: 1024,
            height: 1024,
          },
          {
            media: "video",
            src: "/videos/config25-maria-chimishkyan-8.mp4",
            alt: "Behind-the-scenes animation of Config design and installation",
            width: 1100,
            height: 1400,
            poster: "/images/config25-building-mural.jpg",
          },
        ]}
        caption={caption}
      />

      <BulletinHoverLightboxCard
        className={styles.offsiteCard}
        label="Team offsite"
        accent="orange"
        stageClassName={styles.offsiteStage}
        icon={{
          src: "/images/team-offsite-icon.svg",
          width: 10,
          height: 10,
        }}
        viewportClassName={styles.offsiteFigure}
        slides={[
          {
            src: "/images/team-offsite.png",
            alt: "Team working together outdoors",
            width: 221,
            height: 315,
          },
          {
            src: "/images/team-offsite-r0001761.jpg",
            alt: "Team gathered outside during the offsite",
            width: 4096,
            height: 2731,
          },
          {
            src: "/images/team-offsite-r0001627.jpg",
            alt: "Team portrait at the offsite",
            width: 2731,
            height: 4096,
          },
          {
            src: "/images/team-offsite-14.png",
            alt: "Offsite moment with the team outdoors",
            width: 1512,
            height: 2016,
          },
          {
            src: "/images/team-offsite-09.png",
            alt: "Team collaborating during the offsite",
            width: 1512,
            height: 2016,
          },
          {
            src: "/images/team-offsite-13.png",
            alt: "Team activity at the offsite",
            width: 1512,
            height: 2016,
          },
          {
            src: "/images/team-offsite-15.png",
            alt: "Team offsite candid portrait",
            width: 2731,
            height: 4096,
          },
          {
            src: "/images/team-offsite-16.png",
            alt: "Wide shot of the team at the offsite",
            width: 4096,
            height: 2731,
          },
        ]}
        caption={
          <>
            {caption} {caption}
          </>
        }
      />

      <section className={styles.behindSection} data-section-block>
        <div className={styles.sectionLabel} data-image-category>
          <span
            className={styles.sectionDot}
            style={{ background: "var(--orange)" }}
          />
          <span className={styles.sectionLabelText}>Behind the scenes</span>
        </div>
        <h1 className={styles.displayTitleHeading}>
          <ArticleLink
            articleId="behind-double-click"
            className={styles.displayTitle}
          >
            <RandomNailText
              text="Behind the double click rate"
              animate={false}
              inline
            />
          </ArticleLink>
        </h1>
        <p className={styles.sectionByline}>By Billy Sweeney</p>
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

      <GoldGraphicArt className={styles.hatColumnDots} />

      <section className={styles.walkthroughSection} data-section-block>
        <div className={styles.sectionLabel} data-image-category>
          <span
            className={styles.sectionDot}
            style={{ background: "var(--hot-red)" }}
          />
          <span className={styles.sectionLabelText}>Walkthrough</span>
        </div>
        <h2 className={styles.displayTitleHeading}>
          <ArticleLink
            articleId="config-walkthrough"
            className={styles.displayTitle}
          >
            <RandomNailText
              text="How Config gets designed start to finish"
              animate={false}
              inline
            />
          </ArticleLink>
        </h2>
        <p className={styles.sectionByline}>By Maria Chimishkyan</p>
      </section>

      <BulletinImageCard
        className={styles.talkCard}
        label="Talk"
        accent="gold"
        figureClassName={styles.config25Figure}
        image={{
          src: "/images/talk-stage.png",
          alt: 'Speaker on stage below “What are we actually doing?”',
          width: 3034,
          height: 1680,
          className: styles.talkPhoto,
        }}
        uploadedBy="Jake"
        caption="Clarity at the front of a process makes agentic workflows successful, and design context can help you use AI with intentionality. In this talk we'll dive into how Figma's entire platform can be leveraged to work with agents efficiently."
        action={{ href: "#", label: "View the talk" }}
      />

      <BulletinImageCard
        className={styles.config25Installation}
        label="Config"
        accent="ice"
        figureClassName={styles.config25Figure}
        image={{
          src: "/images/config25-installation.jpg",
          alt: "Colorful modular panels installation at Config",
          width: 1024,
          height: 693,
          className: styles.config25InstallationPhoto,
        }}
        caption={caption}
      />

      <BulletinImageCard
        className={styles.config25PosterWall}
        label="Config"
        accent="orange"
        figureClassName={styles.config25Figure}
        image={{
          src: "/images/config25-playbook-cover.jpg",
          alt: "Posting Figma playbook art on a construction wall",
          width: 1500,
          height: 2000,
          className: styles.config25PosterPhoto,
        }}
        caption={caption}
      />

      <PurpleGraphicArt className={styles.row5TeamDots} />

      <BulletinImageCard
        className={styles.config25Sidewalk}
        label="Config"
        accent="yellow"
        figureClassName={styles.config25Figure}
        image={{
          src: "/images/config25-sidewalk-selfie.png",
          alt: "Team sidewalk selfie at Config",
          width: 2000,
          height: 1500,
          className: styles.config25SidewalkPhoto,
        }}
        caption={caption}
      />

      <section className={styles.pluginsSection} data-section-block>
        <div className={styles.sectionLabel} data-image-category>
          <span
            className={styles.sectionDot}
            style={{ background: "var(--orange)" }}
          />
          <span className={styles.sectionLabelText}>Behind the scenes</span>
        </div>
        <h2 className={styles.displayTitleHeading}>
          <ArticleLink articleId="plugins-shaders" className={styles.displayTitle}>
            <RandomNailText
              text="Creating plugins and shaders"
              animate={false}
              inline
            />
          </ArticleLink>
        </h2>
        <p className={styles.sectionByline}>By Rogie King</p>
      </section>

      <BulletinImageCard
        className={styles.config25Collage}
        label="Config"
        accent="periwinkle"
        figureClassName={styles.config25Figure}
        image={{
          src: "/images/config25-collage.jpg",
          alt: "Collage of playful Figma characters, doodles, and lettering",
          width: 1080,
          height: 1080,
          className: styles.config25CollagePhoto,
        }}
        caption={caption}
      />

      <GreenNeonGraphicArt className={styles.row8GreenDots} />

      <BulletinImageCard
        className={styles.config25TeamGroup}
        label="Config"
        accent="neonGreen"
        figureClassName={styles.config25Figure}
        image={{
          src: "/images/config25-team-group.jpg",
          alt: "Design team group photo in the office",
          width: 4096,
          height: 2731,
          className: styles.config25TeamGroupPhoto,
        }}
        caption={caption}
      />

      <section className={styles.deepDiveSection} data-section-block>
        <div className={styles.sectionLabel} data-image-category>
          <span
            className={styles.sectionDot}
            style={{ background: "var(--periwinkle)" }}
          />
          <span className={styles.sectionLabelText}>Deep dive</span>
        </div>
        <h2 className={styles.displayTitleHeading}>
          <ArticleLink
            articleId="typography-deep-dive"
            className={styles.displayTitle}
          >
            <RandomNailText
              text="The curious case of typography in Figma"
              animate={false}
              inline
            />
          </ArticleLink>
        </h2>
        <p className={styles.sectionByline}>By Rasmus Anderson</p>
      </section>

      <div className={styles.loadMoreBand}>
        <Link href="#" className={styles.loadMore}>
          Load more
        </Link>
      </div>

      <AlumniThankYouBand />

      <FeedFooterStack>
        <GrayCanvasFooter />
      </FeedFooterStack>
    </div>
    </AlumniMarqueeProvider>
    </ArticleLightboxProvider>
  );
}