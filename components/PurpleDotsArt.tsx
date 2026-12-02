import { readFileSync } from "node:fs";
import { join } from "node:path";

type PurpleDotsArtProps = {
  className?: string;
};

/** Inline SVG so jitter animation can paint past the viewBox (no img clipping). */
export function PurpleDotsArt({ className }: PurpleDotsArtProps) {
  const markup = readFileSync(
    join(process.cwd(), "public/images/purple-dots.svg"),
    "utf8",
  );

  return (
    <div
      className={className}
      aria-hidden
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}