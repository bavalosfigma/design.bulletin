import {
  FIRST_LAYOUT_SPACER_COLUMN_SKIP,
  INTERSTITIAL_BLANK_ID_PREFIX,
  INTERSTITIAL_SPACER_ID_PREFIX,
  decorateEditorialFeed,
  isAutoFeedDecoration,
} from "@/lib/feedInterstitialGraphics";
import type { HomeFeedItem } from "@/lib/homeFeed";

export const BAND_COLUMN_SPANS = [2, 3] as const;
export type BandColumnSpan = (typeof BAND_COLUMN_SPANS)[number];

export const ARTICLE_COLUMN_SPANS = [6] as const;
export type ArticleColumnSpan = (typeof ARTICLE_COLUMN_SPANS)[number];

export function randomArticleColumnSpan(): ArticleColumnSpan {
  return 6;
}

export function randomBandColumnSpan(): BandColumnSpan {
  const index = Math.floor(Math.random() * BAND_COLUMN_SPANS.length);
  return BAND_COLUMN_SPANS[index] ?? 3;
}

export function usesVariableBandSpan(item: HomeFeedItem): boolean {
  if (item.kind === "loadMore" || item.kind === "article") return false;
  if (item.kind === "gridPlaceholder") {
    return (
      !item.id.startsWith(INTERSTITIAL_BLANK_ID_PREFIX) &&
      !item.id.startsWith(INTERSTITIAL_SPACER_ID_PREFIX)
    );
  }
  if (isAutoFeedDecoration(item)) return false;
  if (item.kind === "art" && item.webmSrc) return false;
  return (
    item.kind === "image" ||
    item.kind === "hoverCarousel" ||
    item.kind === "art"
  );
}

export function withRandomBandSpan<T extends HomeFeedItem>(item: T): T {
  if (!usesVariableBandSpan(item)) return item;
  return { ...item, columnSpan: randomBandColumnSpan() };
}

export function withColumnSpan<T extends HomeFeedItem>(
  item: T,
  columnSpan: number,
): T {
  return { ...item, columnSpan };
}

export function randomizeFeedPackableSpans(items: HomeFeedItem[]): HomeFeedItem[] {
  return items.map((item) => withRandomBandSpan(item));
}

/** Fresh spans, graphics, and spacers — same rules as demo key inserts. */
export function buildRandomizedEditorialFeed(items: HomeFeedItem[]): HomeFeedItem[] {
  return decorateEditorialFeed(randomizeFeedPackableSpans(items), {
    leadingSpacerColumnSkip: FIRST_LAYOUT_SPACER_COLUMN_SKIP,
  });
}