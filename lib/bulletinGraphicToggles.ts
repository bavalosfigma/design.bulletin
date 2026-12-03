/** Registry of experimental canvas graphics — add entries here to expose new menu toggles. */
export const BULLETIN_GRAPHIC_TOGGLES = [
  {
    id: "galleryDotTrail",
    label: "Gallery dot trail",
    description: "16px paint dots on the header and gallery",
    default: false,
    shortcut: null,
  },
  {
    id: "grayCanvasDots",
    label: "Gray canvas dots",
    description: "Large clipped dots in the footer grid",
    default: true,
    shortcut: null,
  },
  {
    id: "layoutGrid",
    label: "Layout grid",
    description: "12-column overlay on the page",
    default: false,
    shortcut: "G",
  },
  {
    id: "imageHoverDim",
    label: "Focus dimming",
    description: "Dim other tiles when hovering a photo",
    default: true,
    shortcut: null,
  },
] as const;

export type GraphicToggleId = (typeof BULLETIN_GRAPHIC_TOGGLES)[number]["id"];

export function defaultGraphicState(): Record<GraphicToggleId, boolean> {
  return Object.fromEntries(
    BULLETIN_GRAPHIC_TOGGLES.map((toggle) => [toggle.id, toggle.default]),
  ) as Record<GraphicToggleId, boolean>;
}

export function graphicToggleById(id: GraphicToggleId) {
  return BULLETIN_GRAPHIC_TOGGLES.find((toggle) => toggle.id === id);
}