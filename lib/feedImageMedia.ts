export const FEED_MEDIA_ASPECT_RATIOS = [
  "3 / 4",
  "1 / 1",
  "4 / 3",
  "16 / 9",
] as const;

export type FeedMediaAspectRatio = (typeof FEED_MEDIA_ASPECT_RATIOS)[number];

const UPLOADER_NAMES = [
  "Taryn",
  "Billy",
  "Maria",
  "Alex",
  "Jordan",
  "Sam",
  "Riley",
  "Casey",
  "Noah",
  "Morgan",
  "Jake",
  "Rema",
  "Priya",
  "Leo",
] as const;

export function randomFeedMediaAspectRatio(
  rng: () => number = Math.random,
): FeedMediaAspectRatio {
  const index = Math.floor(rng() * FEED_MEDIA_ASPECT_RATIOS.length);
  return FEED_MEDIA_ASPECT_RATIOS[index] ?? "3 / 4";
}

export function randomFeedUploader(
  rng: () => number = Math.random,
): string {
  const index = Math.floor(rng() * UPLOADER_NAMES.length);
  return UPLOADER_NAMES[index] ?? UPLOADER_NAMES[0];
}