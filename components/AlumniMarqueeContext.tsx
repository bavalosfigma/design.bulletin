"use client";

import { withBasePath } from "@/lib/withBasePath";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

const CREDITS_MUSIC_SRC = withBasePath(
  "/audio/graduation-friends-forever.mp3",
);

type AlumniMarqueeContextValue = {
  marqueeOpen: boolean;
  onMarqueeToggle: () => void;
  onMarqueeClose: () => void;
  getCreditsAudio: () => HTMLAudioElement;
};

const AlumniMarqueeContext = createContext<AlumniMarqueeContextValue | null>(
  null,
);

export function AlumniMarqueeProvider({ children }: { children: ReactNode }) {
  const [marqueeOpen, setMarqueeOpen] = useState(false);
  const marqueeOpenRef = useRef(marqueeOpen);
  marqueeOpenRef.current = marqueeOpen;
  const creditsAudioRef = useRef<HTMLAudioElement | null>(null);

  const getCreditsAudio = useCallback(() => {
    if (!creditsAudioRef.current) {
      creditsAudioRef.current = new Audio(CREDITS_MUSIC_SRC);
    }
    return creditsAudioRef.current;
  }, []);

  const onMarqueeToggle = useCallback(() => {
    if (!marqueeOpenRef.current) {
      void getCreditsAudio().play().catch(() => {
        /* blocked without user gesture */
      });
    }
    setMarqueeOpen((open) => !open);
  }, [getCreditsAudio]);

  const onMarqueeClose = useCallback(() => {
    setMarqueeOpen(false);
  }, []);

  useEffect(() => {
    if (!marqueeOpen) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onMarqueeClose();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [marqueeOpen, onMarqueeClose]);

  useEffect(() => {
    if (marqueeOpen) {
      return;
    }
    const audio = creditsAudioRef.current;
    if (!audio) {
      return;
    }
    audio.pause();
    audio.currentTime = 0;
  }, [marqueeOpen]);

  useEffect(() => {
    return () => {
      creditsAudioRef.current?.pause();
    };
  }, []);

  const value = useMemo(
    () => ({ marqueeOpen, onMarqueeToggle, onMarqueeClose, getCreditsAudio }),
    [marqueeOpen, onMarqueeToggle, onMarqueeClose, getCreditsAudio],
  );

  return (
    <AlumniMarqueeContext.Provider value={value}>
      {children}
    </AlumniMarqueeContext.Provider>
  );
}

export function useAlumniMarquee() {
  const context = useContext(AlumniMarqueeContext);
  if (!context) {
    throw new Error("useAlumniMarquee must be used within AlumniMarqueeProvider");
  }
  return context;
}