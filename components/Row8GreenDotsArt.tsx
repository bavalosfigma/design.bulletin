import { readFileSync } from "node:fs";
import { join } from "node:path";

type Row8GreenDotsArtProps = {
  className?: string;
};

/** Inline SVG (scoped) on row 8 cols 6–7; jitter at 0.5s. */
export function Row8GreenDotsArt({ className }: Row8GreenDotsArtProps) {
  const raw = readFileSync(
    join(process.cwd(), "public/images/row8-green-dots.svg"),
    "utf8",
  );
  const markup = raw
    .replaceAll('class="dm-art"', 'class="dm-row8-green-art"')
    .replaceAll(".dm-art", ".dm-row8-green-art");

  return (
    <div
      className={className}
      aria-hidden
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}