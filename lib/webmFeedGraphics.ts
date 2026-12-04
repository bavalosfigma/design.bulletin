/**
 * Interstitial clips in `public/videos/webm/`.
 * Loop order when placing graphics: 06 → 05 → … → 01 → repeat.
 * Add filenames here when you add files (numeric prefix sets order).
 */
export const FEED_WEBM_DIR = "/videos/webm";

export const FEED_WEBM_CLIP_NAMES = [
  "01-green-grid.webm",
  "02-purple-blocks.webm",
  "03-gold-lines.webm",
  "04-green-neon-ring.webm",
  "05-pink-dots.webm",
  "06-multicolor-flower.webm",
] as const;

export type FeedWebmPath = `${typeof FEED_WEBM_DIR}/${(typeof FEED_WEBM_CLIP_NAMES)[number]}`;

export const FEED_WEBM_LOOP = FEED_WEBM_CLIP_NAMES.map(
  (name) => `${FEED_WEBM_DIR}/${name}` as FeedWebmPath,
);

export const INTERSTITIAL_COLUMN_SPANS = [2, 3] as const;
export type InterstitialColumnSpan = (typeof INTERSTITIAL_COLUMN_SPANS)[number];

export type InterstitialGraphicLayout = {
  webmSrc: FeedWebmPath;
  columnSpan: InterstitialColumnSpan;
};

const LOOP_LEN = FEED_WEBM_LOOP.length;

export function randomInterstitialColumnSpan(
  rng: () => number = Math.random,
): InterstitialColumnSpan {
  const index = Math.floor(rng() * INTERSTITIAL_COLUMN_SPANS.length);
  return INTERSTITIAL_COLUMN_SPANS[index] ?? 2;
}

/** `index` = 0 for the first graphic in the feed, 1 for the second, etc. */
export function interstitialLayoutForIndex(index: number): InterstitialGraphicLayout {
  const safe = Number.isFinite(index) ? Math.max(0, Math.floor(index)) : 0;

  const webmReverseIndex =
    LOOP_LEN > 0 ? LOOP_LEN - 1 - (safe % LOOP_LEN) : 0;
  const webmSrc = FEED_WEBM_LOOP[webmReverseIndex] ?? FEED_WEBM_LOOP[0];
  const columnSpan =
    INTERSTITIAL_COLUMN_SPANS[safe % INTERSTITIAL_COLUMN_SPANS.length] ?? 2;

  return { webmSrc, columnSpan };
}