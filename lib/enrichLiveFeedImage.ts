import { randomBulletinAccentColor } from "@/components/BulletinImageHeader";
import {
  randomFeedMediaAspectRatio,
  randomFeedUploader,
} from "@/lib/feedImageMedia";
import type { FeedImageItem } from "@/lib/homeFeed";

/** Random header accent, uploader, and media aspect for each new live image entry. */
export function enrichLiveFeedImage<T extends FeedImageItem>(item: T): T {
  return {
    ...item,
    accent: randomBulletinAccentColor(),
    uploadedBy: randomFeedUploader(),
    mediaAspectRatio: randomFeedMediaAspectRatio(),
  };
}