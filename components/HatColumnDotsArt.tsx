import { readFileSync } from "node:fs";
import { join } from "node:path";

type HatColumnDotsArtProps = {
  className?: string;
};

/** Inline SVG (scoped) so jitter animation is not overridden by other `.dm-art` on the page. */
export function HatColumnDotsArt({ className }: HatColumnDotsArtProps) {
  const raw = readFileSync(
    join(process.cwd(), "public/images/purple-dots-hat-column.svg"),
    "utf8",
  );
  const markup = raw
    .replaceAll('class="dm-art"', 'class="dm-hat-column-art"')
    .replaceAll(".dm-art", ".dm-hat-column-art");

  return (
    <div
      className={className}
      aria-hidden
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}