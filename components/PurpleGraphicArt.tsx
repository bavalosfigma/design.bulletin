import { withBasePath } from "@/lib/withBasePath";

type PurpleGraphicArtProps = {
  className?: string;
};

/** Row 6 purple graphic — looping WebM. */
export function PurpleGraphicArt({ className }: PurpleGraphicArtProps) {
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
        src={withBasePath("/videos/purplegraphic.webm")}
        type="video/webm"
      />
    </video>
  );
}