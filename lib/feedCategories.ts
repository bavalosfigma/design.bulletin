import type { HomeFeedItem } from "@/lib/homeFeed";

export const FEED_CATEGORY_IDS = [
  "all",
  "archive",
  "work",
  "team",
  "thoughts",
] as const;

export type FeedCategoryId = (typeof FEED_CATEGORY_IDS)[number];

export const FEED_CATEGORY_LABELS: Record<FeedCategoryId, string> = {
  all: "all",
  archive: "archive",
  work: "work",
  team: "team",
  thoughts: "thoughts",
};

const TEAM_ITEM_IDS = new Set([
  "maker-week",
  "offsite-card",
  "config25-team-group",
]);

const ARCHIVE_ITEM_IDS = new Set([
  "figma-merch",
  "config-merch",
  "talk-card",
  "config25-installation",
  "config25-poster-wall",
  "config25-sidewalk",
  "config25-collage",
]);

export function feedItemCategory(
  item: HomeFeedItem,
): FeedCategoryId | null {
  if (item.kind === "loadMore") return null;
  if (item.kind === "article") return "thoughts";
  if (item.kind !== "image" && item.kind !== "hoverCarousel") return null;

  if (TEAM_ITEM_IDS.has(item.id) || /team/i.test(item.label)) return "team";
  if (ARCHIVE_ITEM_IDS.has(item.id)) return "archive";
  return "work";
}

export function feedItemMatchesCategory(
  item: HomeFeedItem,
  category: FeedCategoryId,
): boolean {
  if (category === "all") return true;
  if (item.kind === "loadMore") return true;
  const entryCategory = feedItemCategory(item);
  if (!entryCategory) return false;
  return entryCategory === category;
}