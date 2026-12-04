import { withBasePath } from "@/lib/withBasePath";

type GreenNeonGraphicArtProps = {
  className?: string;
};

/** Row 8 green neon graphic — looping WebM. */
export function GreenNeonGraphicArt({ className }: GreenNeonGraphicArtProps) {
  return (
    <video
      className={className}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      aria-hidden
    >
      <source
        src={withBasePath("/videos/greenneon-graphic.webm")}
        type="video/webm"
      />
    </video>
  );
}