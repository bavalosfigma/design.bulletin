import {
  decorateEditorialFeed,
  indexGraphicsByAnchor,
  isAutoFeedSpacer,
  nextGraphicSequence,
} from "@/lib/feedInterstitialGraphics";
import type { HomeFeedItem } from "@/lib/homeFeed";

function countsAsEntry(item: HomeFeedItem): boolean {
  if (item.kind === "loadMore") return false;
  return !isAutoFeedSpacer(item);
}

/** Drops the oldest real entry. A spacer left with nothing after it is removed too. */
export function removeLastFeedEntry(items: HomeFeedItem[]): HomeFeedItem[] {
  let lastEntry = -1;
  for (let i = items.length - 1; i >= 0; i -= 1) {
    if (!countsAsEntry(items[i])) continue;
    lastEntry = i;
    break;
  }
  if (lastEntry < 0) return items;

  const drop = new Set<number>([lastEntry]);
  for (let i = lastEntry + 1; i < items.length; i += 1) {
    if (items[i].kind === "loadMore") break;
    if (isAutoFeedSpacer(items[i])) drop.add(i);
    else break;
  }

  return items.filter((_, index) => !drop.has(index));
}

/**
 * Prepends `entry`, optionally drops the tail card, then re-runs
 * `decorateEditorialFeed` (same pass as the initial layout on load).
 */
export function prependFeedEntry(
  items: HomeFeedItem[],
  entry: HomeFeedItem,
  options?: { popLast?: boolean },
): HomeFeedItem[] {
  let next: HomeFeedItem[] = [entry, ...items];
  if (options?.popLast) {
    next = removeLastFeedEntry(next);
  }

  const preservedGraphicsByAnchor = indexGraphicsByAnchor(items);
  return decorateEditorialFeed(next, {
    preservedGraphicsByAnchor,
    nextGraphicSequence: nextGraphicSequence(preservedGraphicsByAnchor),
  });
}