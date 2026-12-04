"use client";

import { useEffect } from "react";
import { useBulletinPreferences } from "@/components/BulletinPreferences";
import { BULLETIN_GRAPHIC_TOGGLES } from "@/lib/bulletinGraphicToggles";
import { BULLETIN_MENU_SECTIONS } from "@/lib/bulletinMenuSections";
import { isEditableTarget } from "@/lib/keyboard";
import styles from "./BulletinMenu.module.css";

function scrollToSection(sectionId: string) {
  document.getElementById(sectionId)?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

export function BulletinMenu() {
  const {
    menuOpen,
    toggleMenu,
    setMenuOpen,
    isGraphicOn,
    toggleGraphic,
    isSectionOn,
    toggleSection,
  } = useBulletinPreferences();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "m" && event.key !== "M") return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isEditableTarget(event.target)) return;
      event.preventDefault();
      toggleMenu();
    };

    const onKeyDownEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !menuOpen) return;
      if (isEditableTarget(event.target)) return;
      setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keydown", onKeyDownEscape);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keydown", onKeyDownEscape);
    };
  }, [toggleMenu, menuOpen, setMenuOpen]);

  if (!menuOpen) return null;

  return (
    <div
      className={styles.menu}
      role="dialog"
      aria-label="Bulletin menu"
      aria-modal="false"
    >
      <p className={styles.title}>Sections</p>
      <ul className={styles.list}>
        {BULLETIN_MENU_SECTIONS.map((section) => {
          const on = isSectionOn(section.id);
          return (
            <li key={section.id}>
              <button
                type="button"
                className={styles.toggle}
                aria-pressed={on}
                onClick={() => {
                  const next = !on;
                  toggleSection(section.id);
                  if (next) {
                    window.requestAnimationFrame(() => {
                      scrollToSection(section.sectionId);
                    });
                  }
                }}
              >
                <span className={styles.toggleText}>
                  <span className={styles.toggleLabel}>{section.label}</span>
                  <span className={styles.toggleDesc}>{section.description}</span>
                </span>
                <span className={styles.state}>{on ? "On" : "Off"}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className={styles.title}>Graphic ideas</p>
      <p className={styles.hint}>Press M to close</p>
      <ul className={styles.list}>
        {BULLETIN_GRAPHIC_TOGGLES.map((toggle) => {
          const on = isGraphicOn(toggle.id);
          return (
            <li key={toggle.id}>
              <button
                type="button"
                className={styles.toggle}
                onClick={() => toggleGraphic(toggle.id)}
                aria-pressed={on}
              >
                <span className={styles.toggleText}>
                  <span className={styles.toggleLabel}>
                    {toggle.label}
                    {toggle.shortcut ? (
                      <span className={styles.shortcut}> ({toggle.shortcut})</span>
                    ) : null}
                  </span>
                  <span className={styles.toggleDesc}>{toggle.description}</span>
                </span>
                <span className={styles.state}>{on ? "On" : "Off"}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}