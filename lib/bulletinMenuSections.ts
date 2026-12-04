/** Optional homepage bands toggled from the M menu (Press M). */
export const BULLETIN_MENU_SECTIONS = [
  {
    id: "figmaFiles",
    sectionId: "footer-figma-files",
    label: "Our figma files",
    description: "Team Figma canvas below the feed",
    default: false,
  },
] as const;

export type SectionToggleId = (typeof BULLETIN_MENU_SECTIONS)[number]["id"];

export function defaultSectionState(): Record<SectionToggleId, boolean> {
  return Object.fromEntries(
    BULLETIN_MENU_SECTIONS.map((section) => [section.id, section.default]),
  ) as Record<SectionToggleId, boolean>;
}

export function sectionToggleById(id: SectionToggleId) {
  return BULLETIN_MENU_SECTIONS.find((section) => section.id === id);
}