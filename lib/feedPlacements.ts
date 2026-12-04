import type { FeedPlacement } from "@/lib/packFeedBands";

export function placementColumnStart(gridColumn: string): number | null {
  const spanMatch = gridColumn.match(/^(\d+) \/ span (\d+)$/);
  if (spanMatch) return Number(spanMatch[1]);
  if (gridColumn === "1 / -1") return 1;
  const lineMatch = gridColumn.match(/^(\d+) \/ (\d+)$/);
  if (lineMatch) return Number(lineMatch[1]);
  return null;
}

export function placementWithSpan(
  placement: FeedPlacement,
  columnSpan: number,
): FeedPlacement {
  const start = placementColumnStart(placement.gridColumn);
  if (start == null) return placement;
  return {
    gridRow: placement.gridRow,
    gridColumn: `${start} / span ${columnSpan}`,
  };
}

export function maxPlacementRow(
  placements: Record<string, FeedPlacement>,
): number {
  let max = 0;
  for (const p of Object.values(placements)) {
    max = Math.max(max, p.gridRow);
  }
  return max;
}