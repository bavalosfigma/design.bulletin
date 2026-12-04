"use client";

import Link from "next/link";
import { useCallback, useMemo, useRef, useState } from "react";
import { BulletinHoverLightboxCard } from "@/components/BulletinHoverLightboxCard";
import { BulletinImageCard } from "@/components/BulletinImageCard";
import { FeedArticleBand } from "@/components/FeedArticleBand";
import { FeedCategoryFilters } from "@/components/FeedCategoryFilters";
import { FeedPost } from "@/components/FeedPost";
import { FeedGridPlaceholder } from "@/components/FeedGridPlaceholder";
import { FeedWebmGraphicArt } from "@/components/FeedWebmGraphicArt";
import { GreenGraphicArt } from "@/components/GreenGraphicArt";
import { GoldGraphicArt } from "@/components/GoldGraphicArt";
import { PurpleGraphicArt } from "@/components/PurpleGraphicArt";
import { GreenNeonGraphicArt } from "@/components/GreenNeonGraphicArt";
import { PurpleDotsArt } from "@/components/PurpleDotsArt";
import { AlumniNamesMarquee } from "@/components/AlumniNamesMarquee";
import { AlumniThankYouBand } from "@/components/AlumniThankYouBand";
import { FigmaFilesBand } from "@/components/FigmaFilesBand";
import { useAlumniMarquee } from "@/components/AlumniMarqueeContext";
import { CreditsKaraoke } from "@/components/CreditsKaraoke";
import { FeedFooterStack } from "@/components/FeedFooterStack";
import { GrayCanvasFooter } from "@/components/GrayCanvasFooter";
import { maxPlacementRow } from "@/lib/feedPlacements";
import { buildRandomizedEditorialFeed, withColumnSpan } from "@/lib/feedColumnSpan";
import { enrichLiveFeedImage } from "@/lib/enrichLiveFeedImage";
import { prependFeedEntry } from "@/lib/feedImageQueue";
import {
  createLiveArticleItem,
  createLivePinkItem,
} from "@/lib/homeFeed";
import {
  DEFAULT_CAPTION,
  INITIAL_FEED_ITEMS,
  feedItemsForPacking,
  type FeedArtVariant,
  type HomeFeedItem,
} from "@/lib/homeFeed";
import {
  feedItemMatchesCategory,
  type FeedCategoryId,
} from "@/lib/feedCategories";
import {
  indexListGraphicsByAnchor,
  isInterstitialBlankColumn,
} from "@/lib/feedInterstitialGraphics";
import { isFeedEntry, toFeedPost, type FeedPostView } from "@/lib/feedPostView";
import { packFeedBands } from "@/lib/packFeedBands";
import { useBulletinPreferences } from "@/components/BulletinPreferences";
import { useFeedDemoKeys } from "@/components/useFeedDemoKeys";
import { useFlipOnLayout } from "@/components/useFlipOnLayout";
import headerStyles from "./BulletinImageHeader.module.css";
import styles from "./HomeBody.module.css";

const FEED_ROW_OFFSET = 1;

const FOOTER_IDS = {
  thankYou: "footer-thank-you",
  marquee: "footer-alumni-marquee",
  feedStack: "footer-feed-stack",
  figmaFiles: "footer-figma-files",
} as const;

function resolveStyle(classKey: string): string {
  const record = styles as Record<string, string>;
  return record[classKey] ?? "";
}

function FeedArt({ variant, className }: { variant: FeedArtVariant; className: string }) {
  switch (variant) {
    case "green":
      return <GreenGraphicArt className={className} />;
    case "purple":
      return <PurpleGraphicArt className={className} />;
    case "gold":
      return <GoldGraphicArt className={className} />;
    case "greenNeon":
      return <GreenNeonGraphicArt className={className} />;
    case "purpleDots":
      return <PurpleDotsArt className={className} />;
    default:
      return null;
  }
}

function renderFeedItem(item: HomeFeedItem) {
  switch (item.kind) {
    case "hoverCarousel": {
      const caption =
        item.caption === "double" ? (
          <>
            {DEFAULT_CAPTION} {DEFAULT_CAPTION}
          </>
        ) : (
          DEFAULT_CAPTION
        );
      return (
        <BulletinHoverLightboxCard
          className={resolveStyle(item.visualClass)}
          label={item.label}
          accent={item.accent}
          uploadedBy={item.uploadedBy}
          stageClassName={
            item.stageClassName ? resolveStyle(item.stageClassName) : undefined
          }
          viewportClassName={
            item.viewportClassName
              ? resolveStyle(item.viewportClassName)
              : undefined
          }
          icon={item.icon}
          slides={item.slides}
          caption={caption}
        />
      );
    }
    case "image":
      return (
        <BulletinImageCard
          className={resolveStyle(item.visualClass)}
          label={item.label}
          accent={item.accent}
          patternFill={item.patternFill === true}
          figureClassName={
            item.figureClassName ? resolveStyle(item.figureClassName) : undefined
          }
          image={
            item.patternFill
              ? undefined
              : {
                  ...item.image,
                  className: item.image.imageClassName
                    ? resolveStyle(item.image.imageClassName)
                    : undefined,
                }
          }
          caption={item.caption ?? DEFAULT_CAPTION}
          uploadedBy={item.uploadedBy}
          mediaAspectRatio={item.mediaAspectRatio}
          action={item.action}
        />
      );
    case "gridPlaceholder":
      if (isInterstitialBlankColumn(item)) {
        return <div className={styles.feedBlankColumn} aria-hidden />;
      }
      return (
        <FeedGridPlaceholder
          className={item.visualClass ? resolveStyle(item.visualClass) : undefined}
        />
      );
    case "art":
      if (item.webmSrc) {
        return (
          <FeedWebmGraphicArt
            key={item.id}
            src={item.webmSrc}
            className={resolveStyle(item.visualClass)}
          />
        );
      }
      return (
        <FeedArt
          variant={item.variant ?? "green"}
          className={resolveStyle(item.visualClass)}
        />
      );
    case "article":
      return (
        <FeedArticleBand
          articleId={item.articleId}
          align={item.align}
          headingLevel={item.headingLevel}
        />
      );
    case "loadMore":
      return (
        <Link href="#" className={styles.loadMore}>
          Load more
        </Link>
      );
    default:
      return null;
  }
}

export function HomeFeed() {
  const { marqueeOpen } = useAlumniMarquee();
  const { isSectionOn } = useBulletinPreferences();
  const figmaFilesOn = isSectionOn("figmaFiles");
  const pinkSeqRef = useRef(0);
  const articleSeqRef = useRef(0);
  const [items, setItems] = useState<HomeFeedItem[]>(() =>
    buildRandomizedEditorialFeed(INITIAL_FEED_ITEMS),
  );
  const [feedView, setFeedView] = useState<"default" | "list">("default");
  const [feedCategory, setFeedCategory] = useState<FeedCategoryId>("all");

  const filteredCanvasItems = useMemo(() => {
    if (feedCategory === "all") return items;
    return items.filter((item) => {
      if (item.kind === "loadMore") return true;
      if (isFeedEntry(item)) return feedItemMatchesCategory(item, feedCategory);
      return false;
    });
  }, [items, feedCategory]);

  const feedEntries = useMemo(() => {
    const entries: HomeFeedItem[] = [];
    for (const item of filteredCanvasItems) {
      if (item.kind === "loadMore") {
        entries.push(item);
      } else if (isFeedEntry(item)) {
        entries.push({ ...item, columnSpan: 12 });
      }
    }
    return entries;
  }, [filteredCanvasItems]);

  const listGraphicsByAnchor = useMemo(
    () => indexListGraphicsByAnchor(items),
    [items],
  );

  const posts = useMemo(() => {
    const views: FeedPostView[] = [];
    for (const item of items) {
      if (!isFeedEntry(item)) continue;
      if (!feedItemMatchesCategory(item, feedCategory)) continue;
      const post = toFeedPost(item, 0);
      if (post) views.push(post);
    }
    const total = views.length;
    return views.map((post, index) => {
      const src = listGraphicsByAnchor.get(post.id);
      return {
        ...post,
        number: String(total - index).padStart(3, "0"),
        graphic: src ? { src } : undefined,
      };
    });
  }, [items, listGraphicsByAnchor, feedCategory]);

  const visibleItems = feedView === "list" ? feedEntries : filteredCanvasItems;

  const placements = useMemo(
    () => packFeedBands(feedItemsForPacking(visibleItems)),
    [visibleItems],
  );

  const itemIds = useMemo(
    () => [
      ...visibleItems.map((i) => i.id),
      ...(figmaFilesOn ? [FOOTER_IDS.figmaFiles] : []),
      FOOTER_IDS.feedStack,
      FOOTER_IDS.marquee,
      FOOTER_IDS.thankYou,
    ],
    [visibleItems, figmaFilesOn],
  );

  const { setRef, captureBeforeUpdate, markEntering } = useFlipOnLayout(itemIds);

  const onBeforeChange = useCallback(
    (enteringIds: string[]) => {
      captureBeforeUpdate();
      markEntering(enteringIds);
    },
    [captureBeforeUpdate, markEntering],
  );

  const handleAddEntry = useCallback(
    (kind: "image" | "article", columnSpan: number) => {
      let entry: HomeFeedItem;
      let popLast = false;

      if (kind === "image") {
        pinkSeqRef.current += 1;
        entry = enrichLiveFeedImage(
          createLivePinkItem(
            pinkSeqRef.current,
            columnSpan as 2 | 3,
          ),
        );
        popLast = true;
      } else {
        articleSeqRef.current += 1;
        entry = withColumnSpan(
          createLiveArticleItem(articleSeqRef.current),
          columnSpan,
        );
      }

      const next = prependFeedEntry(items, entry, { popLast });
      const enteringIds = next
        .filter((item) => !items.some((prev) => prev.id === item.id))
        .map((item) => item.id);

      onBeforeChange(enteringIds);
      setItems(next);
    },
    [items, onBeforeChange],
  );

  useFeedDemoKeys(handleAddEntry);

  const footerRow = useMemo(
    () => maxPlacementRow(placements) + 1 + FEED_ROW_OFFSET,
    [placements],
  );

  const footerBandOffset = figmaFilesOn ? 1 : 0;
  const figmaFilesRow = footerRow;
  const feedStackRow = footerRow + footerBandOffset;
  const marqueeRow = feedStackRow + 1;
  const thankYouRow = feedStackRow + (marqueeOpen ? 2 : 1);

  return (
    <>
      <div className={styles.root} data-home-canvas>
      <div className={styles.feedMetaBand} data-feed-meta>
        <FeedCategoryFilters value={feedCategory} onChange={setFeedCategory} />
        <span className={headerStyles.mono}>Updated 10.24.2025</span>
        <span className={styles.feedViewToggle}>
          <button
            type="button"
            className={
              feedView === "default" ? styles.feedViewActive : undefined
            }
            aria-pressed={feedView === "default"}
            onClick={() => setFeedView("default")}
          >
            Default
          </button>
          <button
            type="button"
            className={feedView === "list" ? styles.feedViewActive : undefined}
            aria-pressed={feedView === "list"}
            onClick={() => setFeedView("list")}
          >
            List
          </button>
        </span>
      </div>
      {visibleItems.map((item) => {
        const placement = placements[item.id];
        const post =
          feedView === "list"
            ? posts.find((entry) => entry.id === item.id)
            : undefined;
        return (
          <div
            key={item.id}
            ref={(el) => setRef(item.id, el)}
            className={
              feedView === "default" && item.kind === "article"
                ? `${styles.feedItem} ${styles.feedItemArticle}`
                : styles.feedItem
            }
            data-feed-item={item.id}
            style={
              placement
                ? {
                    gridRow: placement.gridRow + FEED_ROW_OFFSET,
                    gridColumn: placement.gridColumn,
                  }
                : undefined
            }
          >
            {item.kind === "loadMore" ? (
              <div className={styles.loadMoreBand}>{renderFeedItem(item)}</div>
            ) : feedView === "list" ? (
              post ? (
                <FeedPost post={post} />
              ) : null
            ) : (
              renderFeedItem(item)
            )}
          </div>
        );
      })}

      {figmaFilesOn ? (
        <div
          id={FOOTER_IDS.figmaFiles}
          ref={(el) => setRef(FOOTER_IDS.figmaFiles, el)}
          className={`${styles.feedItem} ${styles.feedFigmaFilesSection}`}
          style={{ gridRow: figmaFilesRow, gridColumn: "1 / -1" }}
        >
          <FigmaFilesBand />
        </div>
      ) : null}

      <div
        ref={(el) => setRef(FOOTER_IDS.feedStack, el)}
        className={styles.feedItem}
        style={{ gridRow: feedStackRow, gridColumn: "1 / -1" }}
      >
        <FeedFooterStack creditsOpen={marqueeOpen}>
          <GrayCanvasFooter />
        </FeedFooterStack>
      </div>

      {marqueeOpen ? (
        <div
          ref={(el) => setRef(FOOTER_IDS.marquee, el)}
          className={`${styles.feedItem} ${styles.feedAlumniMarqueeSection}`}
          style={{ gridRow: marqueeRow, gridColumn: "1 / -1" }}
          role="region"
          aria-label="Contributors"
        >
          <AlumniNamesMarquee />
        </div>
      ) : null}

      <div
        ref={(el) => setRef(FOOTER_IDS.thankYou, el)}
        className={`${styles.feedItem} ${styles.feedThankYouSection}`}
        style={{ gridRow: thankYouRow, gridColumn: "1 / -1" }}
      >
        <AlumniThankYouBand />
      </div>
    </div>
      <CreditsKaraoke layout="fixed" />
    </>
  );
}