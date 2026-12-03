import { withBasePath } from "@/lib/withBasePath";

/** @font-face URLs must include the Pages base path; globals.css cannot. */
export function BasePathFontFaces() {
  const sans = withBasePath("/fonts/Figma-Sans-VF.woff2");
  const mono = withBasePath("/fonts/Figma-Mono-VF.woff2");
  const nail = withBasePath("/fonts/ABCConnect-Nail-Trial.woff2");

  const css = `
@font-face {
  font-family: "Figma Sans VF";
  src: url("${sans}") format("woff2");
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Figma Mono VF";
  src: url("${mono}") format("woff2");
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "ABC Connect Nail";
  src: url("${nail}") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}`;

  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}