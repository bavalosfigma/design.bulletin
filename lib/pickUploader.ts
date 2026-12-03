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
] as const;

/** Stable pseudo-random uploader per asset (SSR-safe). */
export function pickUploader(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (Math.imul(31, hash) + seed.charCodeAt(i)) | 0;
  }
  const index = Math.abs(hash) % UPLOADER_NAMES.length;
  return UPLOADER_NAMES[index]!;
}