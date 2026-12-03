#!/usr/bin/env node
/**
 * Validates HomeBody band layout: no overlapping grid-column spans per grid-row.
 * Usage: node .cursor/skills/canvas-bands/scripts/validate-bands.mjs [cssPath]
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const defaultCss = join(
  __dirname,
  "..",
  "..",
  "..",
  "..",
  "components",
  "HomeBody.module.css",
);
const cssPath = process.argv[2] ?? defaultCss;
const GRID_COLUMNS = 12;

const css = readFileSync(cssPath, "utf8");

/** @param {string} decl */
function parseGridColumn(decl) {
  const raw = decl.trim();
  if (raw === "1 / -1") {
    return { start: 1, end: GRID_COLUMNS + 1 };
  }

  const spanMatch = raw.match(/^(\d+)\s*\/\s*span\s+(\d+)$/);
  if (spanMatch) {
    const start = Number(spanMatch[1]);
    const span = Number(spanMatch[2]);
    return { start, end: start + span };
  }

  const lineMatch = raw.match(/^(\d+)\s*\/\s*(-?\d+)$/);
  if (lineMatch) {
    const start = Number(lineMatch[1]);
    let endLine = Number(lineMatch[2]);
    if (endLine === -1) endLine = GRID_COLUMNS + 1;
    return { start, end: endLine };
  }

  return null;
}

/** @type {Map<string, { row: number, col: {start:number,end:number}, selector: string }[]>} */
const byRow = new Map();

const ruleRe = /\.([a-zA-Z0-9_-]+)\s*\{([^}]*)\}/g;
let match;
while ((match = ruleRe.exec(css)) !== null) {
  const selector = match[1];
  const body = match[2];
  if (body.includes("@") || selector.includes("displayTitle")) continue;

  const rowM = body.match(/grid-row:\s*(\d+)/);
  const colM = body.match(/grid-column:\s*([^;]+)/);
  if (!rowM || !colM) continue;

  const col = parseGridColumn(colM[1]);
  if (!col) {
    console.error(`Parse error: .${selector} grid-column: ${colM[1].trim()}`);
    process.exit(1);
  }

  const row = Number(rowM[1]);
  if (!byRow.has(row)) byRow.set(row, []);
  byRow.get(row).push({ row, col, selector });
}

let failed = false;

for (const [row, items] of [...byRow.entries()].sort((a, b) => a[0] - b[0])) {
  /** @type {boolean[]} */
  const occupied = Array(GRID_COLUMNS + 1).fill(false);

  for (const item of items) {
    const { start, end } = item.col;
    for (let c = start; c < end; c++) {
      if (c < 1 || c > GRID_COLUMNS) {
        console.error(
          `Band ${row}: .${item.selector} uses column ${c} outside 1–12`,
        );
        failed = true;
        continue;
      }
      if (occupied[c]) {
        console.error(
          `Band ${row}: .${item.selector} overlaps another item at column ${c}`,
        );
        failed = true;
      }
      occupied[c] = true;
    }
  }
}

if (failed) {
  console.error("\nBand validation failed.");
  process.exit(1);
}

console.log(
  `OK: ${byRow.size} band(s), ${[...byRow.values()].reduce((n, a) => n + a.length, 0)} placed item(s) in ${cssPath}`,
);