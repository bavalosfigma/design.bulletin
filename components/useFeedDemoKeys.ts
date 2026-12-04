"use client";

import { useEffect } from "react";
import {
  ARTICLE_COLUMN_SPANS,
  BAND_COLUMN_SPANS,
  type ArticleColumnSpan,
  type BandColumnSpan,
} from "@/lib/feedColumnSpan";
import { isEditableTarget } from "@/lib/keyboard";

export type FeedDemoAddKind = "image" | "article";

/** `2` / `3` → community image (digit = column span). */
const IMAGE_KEY_TO_SPAN: Record<string, BandColumnSpan> = {
  "2": 2,
  "3": 3,
};

/** `5` / `6` → article spanning 6 columns. */
const ARTICLE_KEY_TO_SPAN: Record<string, ArticleColumnSpan> = {
  "5": 6,
  "6": 6,
};

function spanForKey(key: string): {
  kind: FeedDemoAddKind;
  columnSpan: number;
} | null {
  const imageSpan = IMAGE_KEY_TO_SPAN[key];
  if (imageSpan && BAND_COLUMN_SPANS.includes(imageSpan)) {
    return { kind: "image", columnSpan: imageSpan };
  }
  const articleSpan = ARTICLE_KEY_TO_SPAN[key];
  if (
    articleSpan &&
    (ARTICLE_COLUMN_SPANS as readonly number[]).includes(articleSpan)
  ) {
    return { kind: "article", columnSpan: articleSpan };
  }
  return null;
}

export function useFeedDemoKeys(
  onAddEntry: (kind: FeedDemoAddKind, columnSpan: number) => void,
) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || isEditableTarget(event.target)) return;

      const action = spanForKey(event.key);
      if (!action) return;

      event.preventDefault();
      onAddEntry(action.kind, action.columnSpan);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onAddEntry]);
}