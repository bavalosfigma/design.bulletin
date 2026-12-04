import { withBasePath } from "@/lib/withBasePath";

type GoldGraphicArtProps = {
  className?: string;
};

/** Row 3 gold graphic (hat column) — looping WebM. */
export function GoldGraphicArt({ className }: GoldGraphicArtProps) {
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
        src={withBasePath("/videos/gold-graphic.webm")}
        type="video/webm"
      />
    </video>
  );
}