import { readFileSync } from "node:fs";
import { join } from "node:path";

type GreenDotsArtProps = {
  className?: string;
};

/** Inline SVG so boil animation can paint past the viewBox (no img clipping). */
export function GreenDotsArt({ className }: GreenDotsArtProps) {
  const raw = readFileSync(
    join(process.cwd(), "public/images/green-dots.svg"),
    "utf8",
  );
  // Scope styles so `.dm-art` rules from purple-dots.svg do not override boil (0.9s).
  const markup = raw
    .replaceAll('class="dm-art"', 'class="dm-green-art"')
    .replaceAll(".dm-art", ".dm-green-art");

  return (
    <div
      className={className}
      aria-hidden
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}