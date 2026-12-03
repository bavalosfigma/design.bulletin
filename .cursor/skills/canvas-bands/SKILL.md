---
name: canvas-bands
description: >-
  Places and validates Design Bulletin canvas content on a 12-column band grid
  (one CSS grid-row per editorial band). Use when editing HomeBody layout,
  adding gallery cards or dot art, assigning grid-column/grid-row, or when the
  user mentions bands, rows, sequences, or the 12-column canvas.
---

# Canvas bands (12-column editorial rows)

## Mental model

- **Band** = one horizontal slice of the bulletin — one **`grid-row` on `.root`** in `HomeBody.module.css`.
- **Sequence** = multiple siblings on the **same band** (same `grid-row`), each with its own `grid-column` span.
- **Article sections** (`behindSection`, `walkthroughSection`) are full-width bands: `grid-column: 1 / -1`.
- Do **not** wrap sequences in a nested `repeat(12)` grid (no monolithic “gallery” wrapper). Siblings on `.root` share the main 12-column grid.

Spacing between bands comes from `.root` `row-gap`, not inner wrappers.

## Placement algorithm

When adding or moving a block:

1. **Pick the band** (`grid-row`) where the item should sit visually.
2. **Choose `grid-column`** as `start / span n` (prefer `span` for clarity).
3. **Check occupancy** on that band: columns 1–12 must not overlap another item on the same `grid-row` (gaps in the middle are fine).
4. **If the next item cannot fit** without overlapping → **increment `grid-row`** (new band). Never squeeze overlapping spans.
5. Add the element in `HomeBody.tsx` in **DOM order** that reads well on mobile (stack order = document order when `grid-row: auto`).
6. Set **`align-self: start`** on band siblings (cards, dot art) unless full-bleed layout says otherwise.
7. Put **page bottom padding** on the last band item (e.g. `padding-bottom: 120px` on the final sequence), not on a wrapper.

## CSS pattern

```css
.myCard {
  grid-column: 4 / span 2;
  grid-row: 8; /* new band only when this line is full or you need a new sequence */
  align-self: start;
}
```

Mobile (`@media (max-width: 900px)`): add the class to the rules that set `grid-row: auto` and `grid-column: 1 / -1`.

## Dot / inline SVG art

Follow `GreenDotsArt` / `Row5TeamDotsArt`: file in `public/images/`, server component with scoped `.dm-*` class rewrite, `grid-column` + `grid-row` on the wrapper class.

## Validate before finishing

From repo root:

```bash
node .cursor/skills/canvas-bands/scripts/validate-bands.mjs
```

Fix any reported **overlap** or **parse** errors. Exit `0` = all bands valid.

## Reference map

Current band map and examples: [examples.md](examples.md).