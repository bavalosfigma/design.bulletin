import {
  interstitialLayoutForIndex,
  type FeedWebmPath,
} from "@/lib/webmFeedGraphics";
import type {
  FeedArtItem,
  FeedGridPlaceholderItem,
  HomeFeedItem,
} from "@/lib/homeFeed";

export const INTERSTITIAL_GRAPHIC_ID_PREFIX = "interstitial-graphic-";
export const INTERSTITIAL_BLANK_ID_PREFIX = "interstitial-blank-";
export const INTERSTITIAL_SPACER_ID_PREFIX = "interstitial-spacer-";
export const INTERSTITIAL_GRAPHIC_VISUAL_CLASS = "interstitialGraphic";
export const INTERSTITIAL_BLANK_VISUAL_CLASS = "feedBlankColumn";

/** WebM tile after this many countable cards. */
export const ENTRIES_PER_GRAPHIC = 4;

/** Countable cards in a spacer cycle before the mandatory gap (after card 3). */
export const SPACER_CYCLE_LENGTH = 3;

/** Optional spacer may follow card 1 or 2 in each cycle (card 3 always gets a gap when more feed follows). */
export const SPACER_OPTIONAL_BEATS = [1, 2] as const;

export const SPACER_COLUMN_SPANS = [1, 2] as const;

/** Blank-column widths to skip before the first spacers on the seed layout. */
export const FIRST_LAYOUT_SPACER_COLUMN_SKIP = 4;

/** No blank-column insert on the spacer beat right after these cards (e.g. hat → dots). */
export const SKIP_SPACER_BEAT_AFTER_ITEM_IDS = new Set<string>(["config-merch"]);

export function isInterstitialGraphic(item: HomeFeedItem): item is FeedArtItem {
  return (
    item.kind === "art" && item.id.startsWith(INTERSTITIAL_GRAPHIC_ID_PREFIX)
  );
}

export function isInterstitialBlankColumn(item: HomeFeedItem): boolean {
  return (
    item.kind === "gridPlaceholder" &&
    item.id.startsWith(INTERSTITIAL_BLANK_ID_PREFIX)
  );
}

export function isInterstitialCheckerboardSpacer(item: HomeFeedItem): boolean {
  return (
    item.kind === "gridPlaceholder" &&
    item.id.startsWith(INTERSTITIAL_SPACER_ID_PREFIX)
  );
}

export function isAutoFeedSpacer(item: HomeFeedItem): boolean {
  return isInterstitialBlankColumn(item) || isInterstitialCheckerboardSpacer(item);
}

export function isAutoFeedDecoration(item: HomeFeedItem): boolean {
  return isInterstitialGraphic(item) || isAutoFeedSpacer(item);
}

export function isEditorialEntry(item: HomeFeedItem): boolean {
  if (item.kind === "loadMore") return false;
  return !isAutoFeedDecoration(item);
}

/** Cards that advance graphic / spacer cadence (not static dot-art bands). */
export function countsTowardGraphicBeat(item: HomeFeedItem): boolean {
  if (!isEditorialEntry(item)) return false;
  if (item.kind === "art") return Boolean(item.webmSrc);
  return true;
}

/** Spacer rhythm ignores full-width article bands (no gaps after them). */
export function countsTowardSpacerBeat(item: HomeFeedItem): boolean {
  return countsTowardGraphicBeat(item) && item.kind !== "article";
}

export function stripInterstitialGraphics(items: HomeFeedItem[]): HomeFeedItem[] {
  return stripAutoFeedDecorations(items);
}

export function stripAutoFeedDecorations(items: HomeFeedItem[]): HomeFeedItem[] {
  return items.filter((item) => !isAutoFeedDecoration(item));
}

function createGraphicAtSequence(sequence: number): FeedArtItem {
  const layout = interstitialLayoutForIndex(sequence);
  return {
    id: `${INTERSTITIAL_GRAPHIC_ID_PREFIX}seq-${sequence}`,
    kind: "art",
    columnSpan: layout.columnSpan,
    visualClass: INTERSTITIAL_GRAPHIC_VISUAL_CLASS,
    webmSrc: layout.webmSrc,
  };
}

function graphicSequenceFromId(id: string): number | null {
  const seq = id.match(/seq-(\d+)$/);
  if (seq) return Number(seq[1]);
  const beat = id.match(/beat-(\d+)$/);
  if (beat) return Number(beat[1]);
  return null;
}

/** Anchor card id (4th countable before the tile) → existing graphic to keep clip stable. */
export function indexGraphicsByAnchor(
  items: HomeFeedItem[],
): Map<string, FeedArtItem> {
  const map = new Map<string, FeedArtItem>();
  let sinceGraphic = 0;

  for (let i = 0; i < items.length; i += 1) {
    const item = items[i];
    if (isInterstitialGraphic(item)) {
      sinceGraphic = 0;
      continue;
    }
    if (isAutoFeedSpacer(item)) continue;
    if (!countsTowardGraphicBeat(item)) continue;

    sinceGraphic += 1;
    if (sinceGraphic < ENTRIES_PER_GRAPHIC) continue;

    const graphic = items[i + 1];
    if (graphic && isInterstitialGraphic(graphic)) {
      map.set(item.id, graphic);
    }
    sinceGraphic = 0;
  }

  return map;
}

/** Alternate list WebM between the 3rd and 4th countable card in each graphic group. */
function listGraphicUsesThirdEntry(groupIndex: number): boolean {
  return groupIndex % 2 === 0;
}

/** Countable card id → WebM clip for list view (same loop as default tiles; on beat 3 or 4, not the row after). */
export function indexListGraphicsByAnchor(
  items: HomeFeedItem[],
): Map<string, FeedWebmPath> {
  const map = new Map<string, FeedWebmPath>();
  let sinceGraphic = 0;
  let groupIndex = 0;
  let thirdItemId: string | null = null;

  for (let i = 0; i < items.length; i += 1) {
    const item = items[i];
    if (isInterstitialGraphic(item)) {
      sinceGraphic = 0;
      thirdItemId = null;
      continue;
    }
    if (isAutoFeedSpacer(item)) continue;
    if (!countsTowardGraphicBeat(item)) continue;

    sinceGraphic += 1;
    if (sinceGraphic === SPACER_CYCLE_LENGTH) {
      thirdItemId = item.id;
    }

    if (sinceGraphic < ENTRIES_PER_GRAPHIC) continue;

    const graphic = items[i + 1];
    const webmSrc =
      graphic && isInterstitialGraphic(graphic) ? graphic.webmSrc : undefined;
    if (webmSrc) {
      const hostId = listGraphicUsesThirdEntry(groupIndex)
        ? thirdItemId
        : item.id;
      if (hostId) map.set(hostId, webmSrc);
    }

    groupIndex += 1;
    sinceGraphic = 0;
    thirdItemId = null;
  }

  return map;
}

export function nextGraphicSequence(
  preservedByAnchor: Map<string, FeedArtItem>,
): number {
  let max = -1;
  for (const graphic of preservedByAnchor.values()) {
    const seq = graphicSequenceFromId(graphic.id);
    if (seq != null) max = Math.max(max, seq);
  }
  return max + 1;
}

function shouldInsertOptionalSpacer(
  spacerIndex: number,
  beatInCycle: (typeof SPACER_OPTIONAL_BEATS)[number],
): boolean {
  const i = (spacerIndex * 5 + beatInCycle * 3 + 1) % 2;
  return i === 0;
}

function spacerColumnSpan(spacerIndex: number): number {
  const i = (spacerIndex * 7 + 2) % SPACER_COLUMN_SPANS.length;
  return SPACER_COLUMN_SPANS[i] ?? 1;
}

function createSpacerAtBeat(spacerIndex: number): FeedGridPlaceholderItem {
  return {
    id: `${INTERSTITIAL_BLANK_ID_PREFIX}spacer-${spacerIndex}`,
    kind: "gridPlaceholder",
    columnSpan: spacerColumnSpan(spacerIndex),
    visualClass: INTERSTITIAL_BLANK_VISUAL_CLASS,
  };
}

function hasEditorialAfter(items: HomeFeedItem[], index: number): boolean {
  for (let i = index + 1; i < items.length; i += 1) {
    if (isEditorialEntry(items[i])) return true;
  }
  return false;
}

/**
 * Walks editorial order: every 4 countable cards → WebM; spacer cycle of 3 cards —
 * after card 1 or 2 maybe a 1–2 col gap; after card 3 always a gap when more feed
 * follows. Same pass on load and prepends.
 */
export type DecorateEditorialFeedOptions = {
  /** Keeps existing WebM clips for groups that already had a graphic. */
  preservedGraphicsByAnchor?: Map<string, FeedArtItem>;
  nextGraphicSequence?: number;
  /** Consume this much blank width before inserting spacers (initial load only). */
  leadingSpacerColumnSkip?: number;
};

export function decorateEditorialFeed(
  items: HomeFeedItem[],
  options?: DecorateEditorialFeedOptions,
): HomeFeedItem[] {
  const core = stripAutoFeedDecorations(items);
  const preserved = options?.preservedGraphicsByAnchor;
  let nextSequence = options?.nextGraphicSequence ?? 0;
  let leadingSpacerSkipRemaining = options?.leadingSpacerColumnSkip ?? 0;

  const result: HomeFeedItem[] = [];
  let sinceGraphic = 0;
  let entriesInSpacerCycle = 0;
  let spacerIndex = 0;

  for (let index = 0; index < core.length; index += 1) {
    const item = core[index];
    result.push(item);

    if (!countsTowardGraphicBeat(item)) continue;

    sinceGraphic += 1;

    if (sinceGraphic >= ENTRIES_PER_GRAPHIC) {
      const anchorId = item.id;
      const kept = preserved?.get(anchorId);
      if (kept) {
        result.push(kept);
      } else {
        result.push(createGraphicAtSequence(nextSequence));
        nextSequence += 1;
      }
      sinceGraphic = 0;
    }

    if (!countsTowardSpacerBeat(item)) continue;

    entriesInSpacerCycle += 1;

    const beatInCycle = entriesInSpacerCycle;
    const mandatorySpacer =
      beatInCycle >= SPACER_CYCLE_LENGTH && hasEditorialAfter(core, index);
    const optionalSpacer =
      (beatInCycle === 1 || beatInCycle === 2) &&
      shouldInsertOptionalSpacer(
        spacerIndex,
        beatInCycle as (typeof SPACER_OPTIONAL_BEATS)[number],
      ) &&
      hasEditorialAfter(core, index);

    if (mandatorySpacer || optionalSpacer) {
      if (!SKIP_SPACER_BEAT_AFTER_ITEM_IDS.has(item.id)) {
        const span = spacerColumnSpan(spacerIndex);
        if (leadingSpacerSkipRemaining > 0) {
          leadingSpacerSkipRemaining = Math.max(0, leadingSpacerSkipRemaining - span);
        } else {
          result.push(createSpacerAtBeat(spacerIndex));
        }
      }
      spacerIndex += 1;
      entriesInSpacerCycle = 0;
    } else if (beatInCycle >= SPACER_CYCLE_LENGTH) {
      entriesInSpacerCycle = 0;
    }
  }

  return result;
}

export function interleaveGraphicsBetweenImages(
  items: HomeFeedItem[],
): HomeFeedItem[] {
  return decorateEditorialFeed(items);
}