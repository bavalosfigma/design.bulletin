import { readFileSync } from "node:fs";
import { join } from "node:path";

type GreenDotsArtProps = {
  className?: string;
};

/** Inline SVG so jitter animation can paint past the viewBox (no img clipping). */
export function GreenDotsArt({ className }: GreenDotsArtProps) {
  const markup = readFileSync(
    join(process.cwd(), "public/images/green-dots.svg"),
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