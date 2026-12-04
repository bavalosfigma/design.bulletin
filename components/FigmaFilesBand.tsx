import { withBasePath } from "@/lib/withBasePath";
import homeStyles from "./HomeBody.module.css";

const FIGMA_FILES_1X = "/assets/figma-design-working.jpg";
const FIGMA_FILES_2X = "/assets/figma-design-working@2x.png";

export function FigmaFilesBand() {
  const src1x = withBasePath(FIGMA_FILES_1X);
  const src2x = withBasePath(FIGMA_FILES_2X);

  return (
    <section
      className={homeStyles.figmaFilesBand}
      aria-labelledby="figma-files-heading"
    >
      <h2 id="figma-files-heading" className={homeStyles.figmaFilesHeading}>
        our figma files
      </h2>
      <figure className={homeStyles.figmaFilesFigure}>
        {/* Native img + srcSet so retina gets 2048px; Next/Image was capped at 1024 intrinsic px. */}
        <img
          className={homeStyles.figmaFilesImage}
          src={src2x}
          srcSet={`${src1x} 1024w, ${src2x} 2048w`}
          sizes="(max-width: 900px) 100vw, 66vw"
          width={2048}
          height={1158}
          alt="Figma Design Working file overview on the canvas"
          decoding="async"
          fetchPriority="low"
        />
        <figcaption className={homeStyles.figmaFilesCaption}>
          <p>Figma Design Working — files and explorations on the team canvas.</p>
          <p>Playground frame selected (2055 × 4842).</p>
        </figcaption>
      </figure>
    </section>
  );
}