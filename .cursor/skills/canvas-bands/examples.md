# Canvas band map (HomeBody)

| Band | `grid-row` | Items (column spans) |
|------|------------|----------------------|
| Hero | 1 | Maker Week 1–2, green dots 5–6, Config 7–10, Team offsite 11–12 |
| Article | 2 | Behind the scenes (full width) |
| Merch | 3 | Purple dots 1–3, Figma merch 6–9, Config merch 10–11, hat dots 12 |
| Article | 4 | Walkthrough (full width) |
| Config seq A | 5 | Talk 1–3, installation 4–5, poster 11–12 |
| Config seq B | 6 | Row dots 1–3, sidewalk 5–8 |
| Article | 7 | Creating plugins and shaders (full width) |
| Config seq C | 8 | Video 1–4, team group photo 8–11 |
| Article | 9 | Deep dive — typography in Figma (full width, centered) |

## Example: add a 2-column card after installation

Installation uses 4–5 on row 5. Next 2-col slot without overlap on row 5: **6–7** or **8–10** (6–10 is free between installation and dots at 9–10).

If you need **cols 1–4** on a new line, that is a **new band** → `grid-row: 6` (and bump sidewalk/videos if that row is taken — renumber downward).

## Anti-pattern

```tsx
// ❌ Nested gallery — one CSS row, hidden inner bands
<div className={styles.configGallery}>
  <Card className={styles.a} />
  <Card className={styles.b} />
</div>
```

```tsx
// ✅ Each sequence uses .root grid-row
<Card className={styles.a} /> {/* grid-row: 5 */}
<Card className={styles.b} /> {/* grid-row: 6 */}
```