export type FeedPlacement = {
  gridRow: number;
  gridColumn: string;
};

export type FeedPackInput = {
  id: string;
  columnSpan: number;
};

const FULL_WIDTH_SPAN = 12;

/**
 * Sequential left-to-right packing on a 12-column band grid.
 * Full-width items (span 12) occupy their own band.
 */
export function packFeedBands(
  items: FeedPackInput[],
): Record<string, FeedPlacement> {
  const placements: Record<string, FeedPlacement> = {};
  let row = 1;
  let col = 1;

  for (const item of items) {
    const span = Math.min(Math.max(item.columnSpan, 1), FULL_WIDTH_SPAN);

    if (span === FULL_WIDTH_SPAN) {
      if (col > 1) {
        row++;
        col = 1;
      }
      placements[item.id] = {
        gridRow: row,
        gridColumn: "1 / -1",
      };
      row++;
      col = 1;
      continue;
    }

    const remaining = FULL_WIDTH_SPAN - col + 1;
    if (span > remaining) {
      row++;
      col = 1;
    }

    placements[item.id] = {
      gridRow: row,
      gridColumn: `${col} / span ${span}`,
    };
    col += span;
    if (col > FULL_WIDTH_SPAN) {
      row++;
      col = 1;
    }
  }

  return placements;
}

export function feedFooterStartRow(feedItems: FeedPackInput[]): number {
  if (feedItems.length === 0) return 1;
  const placements = packFeedBands(feedItems);
  let maxRow = 0;
  for (const item of feedItems) {
    const p = placements[item.id];
    if (p) maxRow = Math.max(maxRow, p.gridRow);
  }
  return maxRow + 1;
}