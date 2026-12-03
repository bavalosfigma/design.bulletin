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

const GRAPHICS_STORAGE_KEY = "bulletin-graphics-v1";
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
};

const BulletinPreferencesContext =
  createContext<BulletinPreferencesContextValue | null>(null);

function loadGraphics(): Record<GraphicToggleId, boolean> {
  const state = defaultGraphicState();

  try {
    const legacy = window.localStorage.getItem(LEGACY_GALLERY_DOT_KEY);
    if (legacy === "true") state.galleryDotTrail = true;
    if (legacy === "false") state.galleryDotTrail = false;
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

export function BulletinPreferencesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [graphics, setGraphics] =
    useState<Record<GraphicToggleId, boolean>>(defaultGraphicState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setGraphics(loadGraphics());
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
    }),
    [
      menuOpen,
      toggleMenu,
      hydrated,
      graphics,
      isGraphicOn,
      setGraphic,
      toggleGraphic,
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