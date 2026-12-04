import { withBasePath } from "@/lib/withBasePath";

type PurpleDotsArtProps = {
  className?: string;
};

/** Row 3 graphic — looping WebM (replaces purple-dots.svg). */
export function PurpleDotsArt({ className }: PurpleDotsArtProps) {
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
        src={withBasePath("/videos/pinkgraphic.webm")}
        type="video/webm"
      />
    </video>
  );
}