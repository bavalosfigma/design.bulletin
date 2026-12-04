import { withBasePath } from "@/lib/withBasePath";
import homeStyles from "./HomeBody.module.css";

/** Full-resolution export; displayed fluid width, no responsive downsizing srcSet. */
const FIGMA_WORKSPACE_SRC = "/assets/figmaworkspace.png";
const FIGMA_WORKSPACE_WIDTH = 5176;
const FIGMA_WORKSPACE_HEIGHT = 2930;

export function FigmaFilesBand() {
  return (
    <section
      className={homeStyles.figmaFilesBand}
      aria-labelledby="figma-files-heading"
    >
      <h2
        id="figma-files-heading"
        className={`${homeStyles.figmaFilesHeading} ${homeStyles.displayTitleHeading}`}
      >
        Our Figma files
      </h2>
      <figure className={homeStyles.figmaFilesFigure}>
        <img
          className={homeStyles.figmaFilesImage}
          src={withBasePath(FIGMA_WORKSPACE_SRC)}
          width={FIGMA_WORKSPACE_WIDTH}
          height={FIGMA_WORKSPACE_HEIGHT}
          alt="Figma Design Working workspace on the canvas"
        />
        <figcaption className={homeStyles.figmaFilesCaption}>
          <p>
            Figma Design Working — files and explorations on the team canvas.
            Narrative specs, UI libraries, and one-off playgrounds live side by
            side so we can jump between story and pixels without losing context.
          </p>
          <p>
            Playground frame selected (2055 × 4842). Getting Started slides and
            Seed Meta/Main components stay on the same file for review,
            critique, and handoff to engineering.
          </p>
        </figcaption>
      </figure>
    </section>
  );
}