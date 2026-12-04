/**
 * Builds lib/teamKaraoke.ts from TEAM_NAMES and CC Karaoke (@CCKaraoke) uploads.
 * Requires yt-dlp on PATH (pip install yt-dlp).
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const CHANNEL_ID = "UCwXOPyNfdUIhsM4NykfhPFw";
const CHANNEL_VIDEOS_URL = `https://www.youtube.com/channel/${CHANNEL_ID}/videos`;
/** Enough uploads for unique picks per roster name. */
const CATALOG_VIDEO_LIMIT = 650;

function loadTeamNames() {
  const src = fs.readFileSync(path.join(root, "lib/teamNames.ts"), "utf8");
  return [...src.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
}

function fetchCatalog() {
  const out = execFileSync(
    "yt-dlp",
    [
      "--flat-playlist",
      `--playlist-end=${CATALOG_VIDEO_LIMIT}`,
      "--print",
      "%(id)s\t%(title)s",
      CHANNEL_VIDEOS_URL,
    ],
    { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
  );

  const byId = new Map();
  for (const line of out.trim().split("\n")) {
    if (!line) continue;
    const tab = line.indexOf("\t");
    const id = line.slice(0, tab);
    const title = line.slice(tab + 1);
    if (id && title) byId.set(id, title);
  }
  return [...byId.entries()].map(([id, title]) => ({ id, title }));
}

function isCcKaraokeUpload(title) {
  return /\(CC Karaoke/i.test(title) || /CC Karaoke\s*[/|]/i.test(title);
}

function hashString(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function pickKaraoke(name, catalog, used) {
  const karaoke = catalog.filter((v) => isCcKaraokeUpload(v.title));
  const pool = karaoke.length > 0 ? karaoke : catalog;
  const sorted = [...pool].sort((a, b) => a.id.localeCompare(b.id));
  const parts = name.split(/\s+/);
  const first = parts[0];
  const last = parts[parts.length - 1];

  const pools = [];
  if (first) {
    pools.push(
      pool.filter((v) =>
        new RegExp(`\\b${escapeRegExp(first)}\\b`, "i").test(v.title),
      ),
    );
  }
  if (last && last !== first) {
    pools.push(
      pool.filter((v) =>
        new RegExp(`\\b${escapeRegExp(last)}\\b`, "i").test(v.title),
      ),
    );
  }

  for (const matchPool of pools) {
    const ranked = [...matchPool].sort((a, b) => a.title.length - b.title.length);
    for (const v of ranked) {
      if (!used.has(v.id)) {
        used.add(v.id);
        return v;
      }
    }
  }

  let idx = hashString(name) % sorted.length;
  for (let i = 0; i < sorted.length; i++) {
    const v = sorted[(idx + i) % sorted.length];
    if (!used.has(v.id)) {
      used.add(v.id);
      return v;
    }
  }
  throw new Error(`No unused CC Karaoke track for ${name}`);
}

function main() {
  const names = loadTeamNames();
  const catalog = fetchCatalog();
  const used = new Set();
  const picks = names.map((name) => ({ name, ...pickKaraoke(name, catalog, used) }));

  const lines = [
    "/** CC Karaoke picks — generated from @CCKaraoke uploads only. */",
    "/** Regenerate: npm run generate:team-karaoke (requires yt-dlp). */",
    `export const CC_KARAOKE_CHANNEL_ID = "${CHANNEL_ID}" as const;`,
    "export const CC_KARAOKE_CHANNEL_URL =",
    '  "https://www.youtube.com/@CCKaraoke" as const;',
    "",
    "export type TeamKaraokePick = {",
    "  videoId: string;",
    "  title: string;",
    "  watchUrl: string;",
    "};",
    "",
    "export const TEAM_KARAOKE_BY_NAME: Record<string, TeamKaraokePick> = {",
  ];

  for (const { name, id, title } of picks) {
    const safeTitle = title.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
    lines.push(`  "${name}": {`);
    lines.push(`    videoId: "${id}",`);
    lines.push(`    title: "${safeTitle}",`);
    lines.push(`    watchUrl: "https://www.youtube.com/watch?v=${id}",`);
    lines.push("  },");
  }

  lines.push("};", "");
  lines.push("export function getTeamKaraoke(name: string): TeamKaraokePick | undefined {");
  lines.push("  return TEAM_KARAOKE_BY_NAME[name];");
  lines.push("}", "");

  fs.writeFileSync(path.join(root, "lib/teamKaraoke.ts"), lines.join("\n"));
  console.log(
    `Wrote lib/teamKaraoke.ts (${picks.length} members, ${used.size} unique videos, ${catalog.length} CC Karaoke catalog entries).`,
  );
}

main();