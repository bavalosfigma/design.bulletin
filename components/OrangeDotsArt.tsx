import { readFileSync } from "node:fs";
import { join } from "node:path";

type OrangeDotsArtProps = {
  className?: string;
};

/** Inline SVG so boil animation can paint past the viewBox (no img clipping). */
export function OrangeDotsArt({ className }: OrangeDotsArtProps) {
  const raw = readFileSync(
    join(process.cwd(), "public/images/orange-dots.svg"),
    "utf8",
  );
  const markup = raw
    .replaceAll('class="dm-art"', 'class="dm-orange-art"')
    .replaceAll(".dm-art", ".dm-orange-art");

  return (
    <div
      className={className}
      aria-hidden
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}