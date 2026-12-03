import { readFileSync } from "node:fs";
import { join } from "node:path";

type Row5TeamDotsArtProps = {
  className?: string;
};

/** Inline SVG (scoped) on row 6; jitter animation at 0.5s. */
export function Row5TeamDotsArt({ className }: Row5TeamDotsArtProps) {
  const raw = readFileSync(
    join(process.cwd(), "public/images/row5-team-dots.svg"),
    "utf8",
  );
  const markup = raw
    .replaceAll('class="dm-art"', 'class="dm-row5-team-art"')
    .replaceAll(".dm-art", ".dm-row5-team-art");

  return (
    <div
      className={className}
      aria-hidden
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}