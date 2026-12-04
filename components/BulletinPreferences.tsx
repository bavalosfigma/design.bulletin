"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  BULLETIN_GRAPHIC_TOGGLES,
  defaultGraphicState,
  type GraphicToggleId,
} from "@/lib/bulletinGraphicToggles";
import {
  BULLETIN_MENU_SECTIONS,
  defaultSectionState,
  type SectionToggleId,
} from "@/lib/bulletinMenuSections";

const GRAPHICS_STORAGE_KEY = "bulletin-graphics-v1";
const SECTIONS_STORAGE_KEY = "bulletin-sections-v1";
const LEGACY_GALLERY_DOT_KEY = "bulletin-gallery-dot-trail";

type BulletinPreferencesContextValue = {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  toggleMenu: () => void;
  hydrated: boolean;
  graphics: Record<GraphicToggleId, boolean>;
  isGraphicOn: (id: GraphicToggleId) => boolean;
  setGraphic: (id: GraphicToggleId, enabled: boolean) => void;
  toggleGraphic: (id: GraphicToggleId) => void;
  sections: Record<SectionToggleId, boolean>;
  isSectionOn: (id: SectionToggleId) => boolean;
  setSection: (id: SectionToggleId, enabled: boolean) => void;
  toggleSection: (id: SectionToggleId) => void;
};

const BulletinPreferencesContext =
  createContext<BulletinPreferencesContextValue | null>(null);

function loadGraphics(): Record<GraphicToggleId, boolean> {
  const state = defaultGraphicState();

  try {
    const legacy = window.localStorage.getItem(LEGACY_GALLERY_DOT_KEY);
    if (legacy === "true") state.grayCanvasDots = true;
    if (legacy === "false") state.grayCanvasDots = false;
  } catch {
    /* ignore */
  }

  try {
    const raw = window.localStorage.getItem(GRAPHICS_STORAGE_KEY);
    if (!raw) return state;
    const parsed = JSON.parse(raw) as Partial<Record<GraphicToggleId, boolean>>;
    for (const toggle of BULLETIN_GRAPHIC_TOGGLES) {
      const value = parsed[toggle.id];
      if (typeof value === "boolean") {
        state[toggle.id] = value;
      }
    }
  } catch {
    /* ignore */
  }

  return state;
}

function persistGraphics(state: Record<GraphicToggleId, boolean>) {
  try {
    window.localStorage.setItem(GRAPHICS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

function loadSections(): Record<SectionToggleId, boolean> {
  const state = defaultSectionState();
  try {
    const raw = window.localStorage.getItem(SECTIONS_STORAGE_KEY);
    if (!raw) return state;
    const parsed = JSON.parse(raw) as Partial<Record<SectionToggleId, boolean>>;
    for (const section of BULLETIN_MENU_SECTIONS) {
      const value = parsed[section.id];
      if (typeof value === "boolean") {
        state[section.id] = value;
      }
    }
  } catch {
    /* ignore */
  }
  return state;
}

function persistSections(state: Record<SectionToggleId, boolean>) {
  try {
    window.localStorage.setItem(SECTIONS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

export function BulletinPreferencesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [graphics, setGraphics] =
    useState<Record<GraphicToggleId, boolean>>(defaultGraphicState);
  const [sections, setSections] =
    useState<Record<SectionToggleId, boolean>>(defaultSectionState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setGraphics(loadGraphics());
    setSections(loadSections());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.dataset.bulletinFocusDim = graphics.imageHoverDim
      ? "true"
      : "false";
  }, [hydrated, graphics.imageHoverDim]);

  const setGraphic = useCallback(
    (id: GraphicToggleId, enabled: boolean) => {
      setGraphics((prev) => {
        const next = { ...prev, [id]: enabled };
        persistGraphics(next);
        return next;
      });
    },
    [],
  );

  const toggleGraphic = useCallback((id: GraphicToggleId) => {
    setGraphics((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      persistGraphics(next);
      return next;
    });
  }, []);

  const isGraphicOn = useCallback(
    (id: GraphicToggleId) => {
      if (!hydrated) {
        return defaultGraphicState()[id];
      }
      return graphics[id];
    },
    [graphics, hydrated],
  );

  const setSection = useCallback((id: SectionToggleId, enabled: boolean) => {
    setSections((prev) => {
      const next = { ...prev, [id]: enabled };
      persistSections(next);
      return next;
    });
  }, []);

  const toggleSection = useCallback((id: SectionToggleId) => {
    setSections((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      persistSections(next);
      return next;
    });
  }, []);

  const isSectionOn = useCallback(
    (id: SectionToggleId) => {
      if (!hydrated) {
        return defaultSectionState()[id];
      }
      return sections[id];
    },
    [sections, hydrated],
  );

  const toggleMenu = useCallback(() => {
    setMenuOpen((open) => !open);
  }, []);

  const value = useMemo(
    () => ({
      menuOpen,
      setMenuOpen,
      toggleMenu,
      hydrated,
      graphics: hydrated ? graphics : defaultGraphicState(),
      isGraphicOn,
      setGraphic,
      toggleGraphic,
      sections: hydrated ? sections : defaultSectionState(),
      isSectionOn,
      setSection,
      toggleSection,
    }),
    [
      menuOpen,
      toggleMenu,
      hydrated,
      graphics,
      isGraphicOn,
      setGraphic,
      toggleGraphic,
      sections,
      isSectionOn,
      setSection,
      toggleSection,
    ],
  );

  return (
    <BulletinPreferencesContext.Provider value={value}>
      {children}
    </BulletinPreferencesContext.Provider>
  );
}

export function useBulletinPreferences(): BulletinPreferencesContextValue {
  const ctx = useContext(BulletinPreferencesContext);
  if (!ctx) {
    throw new Error(
      "useBulletinPreferences must be used within BulletinPreferencesProvider",
    );
  }
  return ctx;
}