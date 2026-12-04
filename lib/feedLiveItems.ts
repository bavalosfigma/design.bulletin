import { LIVE_IMAGE_ID, type HomeFeedItem } from "@/lib/homeFeed";

const LIVE_ARTICLE_ID_PREFIXES = [
  "live-design-article-band-",
  "live-skateboards-article-band-",
] as const;

export function isLiveDynamicFeedItem(item: HomeFeedItem): boolean {
  if (item.id.startsWith(`${LIVE_IMAGE_ID}-`)) return true;
  return LIVE_ARTICLE_ID_PREFIXES.some((prefix) => item.id.startsWith(prefix));
}