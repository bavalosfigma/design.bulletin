"use client";

import {
  FEED_CATEGORY_IDS,
  FEED_CATEGORY_LABELS,
  type FeedCategoryId,
} from "@/lib/feedCategories";
import styles from "./HomeBody.module.css";

type FeedCategoryFiltersProps = {
  value: FeedCategoryId;
  onChange: (category: FeedCategoryId) => void;
};

export function FeedCategoryFilters({
  value,
  onChange,
}: FeedCategoryFiltersProps) {
  return (
    <div className={styles.feedCategoryFilters} role="group" aria-label="Filter feed">
      {FEED_CATEGORY_IDS.map((id) => {
        const selected = value === id;
        return (
          <button
            key={id}
            type="button"
            className={styles.feedCategoryChip}
            aria-pressed={selected}
            onClick={() => onChange(id)}
          >
            <span className={styles.feedCategoryDot} aria-hidden />
            <span className={styles.feedCategoryLabel}>
              {FEED_CATEGORY_LABELS[id]}
            </span>
          </button>
        );
      })}
    </div>
  );
}