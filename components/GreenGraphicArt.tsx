import { withBasePath } from "@/lib/withBasePath";

type GreenGraphicArtProps = {
  className?: string;
};

/** Row 1 green graphic — looping WebM. */
export function GreenGraphicArt({ className }: GreenGraphicArtProps) {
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
        src={withBasePath("/videos/greengraphic.webm")}
        type="video/webm"
      />
    </video>
  );
}