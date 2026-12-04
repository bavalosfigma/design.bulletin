/**
 * Line-synced lyrics (Vitamin C — Graduation). LRC timestamps aligned to 12s intro.
 */
export const GRADUATION_INSTRUMENTAL_INTRO_MS = 12_000;
export const GRADUATION_LYRICS_OFFSET_MS =
  GRADUATION_INSTRUMENTAL_INTRO_MS - 24_220;

const GRADUATION_LRC_LINES: { at: string; text: string }[] = [
  { at: "00:24.22", text: "And so we talked all night about the rest of our lives" },
  { at: "00:27.40", text: "Where we're gonna be when we turn twenty-five" },
  { at: "00:30.75", text: "I keep thinking times will never change" },
  { at: "00:33.61", text: "Keep on thinking things will always be the same (Be the same)" },
  { at: "00:36.17", text: "But when we leave this year we won't be coming back" },
  { at: "00:39.51", text: "No more hanging out 'cause we're on a different track" },
  { at: "00:41.96", text: "And if you got something that you need to say" },
  {
    at: "00:45.29",
    text: "You better say it right now 'cause you don't have another day (Another day)",
  },
  { at: "00:47.97", text: "'Cause we're moving on and we can't slow down" },
  { at: "00:51.30", text: "These memories are playing like a film without sound" },
  { at: "00:54.03", text: "And I keep thinking of that night in June" },
  {
    at: "00:56.91",
    text: "I didn't know much of love, but it came too soon (Oh, it came too soon)",
  },
  { at: "01:00.11", text: "And there was me and you and then we got real blue" },
  { at: "01:03.38", text: "Stay at home talking on the telephone with me" },
  { at: "01:05.70", text: "We'd get so excited and we'd get so scared" },
  { at: "01:09.36", text: "Laughing at ourselves thinking life's not fair (Mm)" },
  { at: "01:14.05", text: "And this is how it feels" },
  { at: "01:16.45", text: "As we go on" },
  { at: "01:19.40", text: "We remember" },
  { at: "01:22.35", text: "All the times we" },
  { at: "01:25.22", text: "Had together" },
  { at: "01:28.08", text: "And as our lives change" },
  { at: "01:31.10", text: "Come whatever" },
  { at: "01:32.61", text: "We will still be" },
  { at: "01:34.12", text: "Friends forever" },
  { at: "01:50.92", text: "So if we get the big jobs and we make the big money" },
  { at: "01:53.93", text: "When we look back now, will our jokes still be funny?" },
  { at: "01:56.98", text: "Will we still remember everything we learned in school?" },
  { at: "02:00.53", text: "Still be tryna break every single rule (Every rule)" },
  { at: "02:03.20", text: "Will little brainy Bobby be the stockbroker man?" },
  { at: "02:05.92", text: "Can Heather find a job that won't interfere with a tan?" },
  { at: "02:09.13", text: "I keep, keep thinking that it's not goodbye (Not goodbye)" },
  { at: "02:12.58", text: "Keep on thinking it's our time to fly (Ooh)" },
  { at: "02:16.87", text: "And this is how it feels" },
  { at: "02:19.35", text: "As we go on" },
  { at: "02:22.28", text: "We remember" },
  { at: "02:25.20", text: "All the times we" },
  { at: "02:28.12", text: "Had together" },
  { at: "02:31.03", text: "And as our lives change" },
  { at: "02:34.10", text: "Come whatever" },
  { at: "02:35.63", text: "We will still be" },
  { at: "02:37.17", text: "Friends forever" },
  { at: "02:42.57", text: "La, la, la, la, la, la, la, la" },
  { at: "02:45.65", text: "La, la, la, la, la, la, la, la" },
  { at: "02:48.83", text: "La, la, la, la, la, la, la, la" },
  { at: "02:53.05", text: "Yeah, yeah, yeah" },
  { at: "02:54.45", text: "La, la, la, la, la, la, la, la" },
  { at: "02:57.50", text: "La, la, la, la, la, la, la, la" },
  { at: "03:00.87", text: "La, la, la, la, la, la, la, la" },
  { at: "03:03.20", text: "We will still be friends forever" },
  { at: "03:38.87", text: "Will we think about tomorrow like we think about now?" },
  { at: "03:41.91", text: "Can we survive it out there?" },
  { at: "03:43.75", text: "Can we make it somehow? (Somehow)" },
  { at: "03:45.58", text: "I guess I thought that this would never end" },
  { at: "03:48.85", text: "And suddenly, it's like we're women and men" },
  { at: "03:51.11", text: "Will the past be a shadow that will follow us 'round?" },
  { at: "03:54.13", text: "Will these memories fade when I leave this town?" },
  { at: "03:57.01", text: "I keep, keep thinking that it's not goodbye (It's not goodbye)" },
  { at: "04:00.57", text: "Keep on thinking it's our time to fly" },
  { at: "04:04.19", text: "As we go on (Ooh)" },
  { at: "04:07.29", text: "We remember (We remember)" },
  { at: "04:10.39", text: "All the times we (Ooh)" },
  { at: "04:13.35", text: "Had together (Oh)" },
  { at: "04:16.30", text: "And as our lives change (Yeah)" },
  { at: "04:19.21", text: "Come whatever (Come whatever)" },
  { at: "04:20.66", text: "We will still be (We will always be friends)" },
  { at: "04:22.12", text: "Friends forever" },
  { at: "04:28.34", text: "As we go on (As we go on)" },
  { at: "04:31.36", text: "We remember (Yeah)" },
  { at: "04:34.38", text: "All the times we (Yeah)" },
  { at: "04:37.22", text: "Had together (Ooh)" },
  { at: "04:40.05", text: "And as our lives change (Ooh)" },
  { at: "04:43.10", text: "Come whatever (Come whatever)" },
  { at: "04:44.62", text: "We will still be (Hey, yeah)" },
  { at: "04:46.14", text: "Friends forever (La, la, la, la, la, la, la, la)" },
  { at: "04:52.20", text: "As we go on (We will always)" },
  { at: "04:55.25", text: "We remember (We will always remember)" },
  { at: "04:58.29", text: "All the times we (Times we had)" },
  { at: "05:01.16", text: "Had together (Yeah)" },
  { at: "05:04.02", text: "And as our lives change (As our lives change)" },
  { at: "05:07.25", text: "Come whatever" },
  { at: "05:08.87", text: "We will still be (Always remember)" },
  { at: "05:10.48", text: "Friends forever (Ah, ooh)" },
];

function parseLrcTimestamp(at: string): number {
  const [mins, rest] = at.split(":");
  const [secs, centis = "0"] = rest.split(".");
  return (
    Number(mins) * 60_000 +
    Number(secs) * 1_000 +
    Number(centis.padEnd(2, "0").slice(0, 2)) * 10
  );
}

export type KaraokeWord = {
  text: string;
  startMs: number;
  endMs: number;
};

export type KaraokeLine = {
  index: number;
  startMs: number;
  endMs: number;
  words: KaraokeWord[];
};

let cachedLines: KaraokeLine[] | null = null;

export function buildGraduationKaraokeLines(): KaraokeLine[] {
  if (cachedLines) {
    return cachedLines;
  }

  const parsed = GRADUATION_LRC_LINES.map((line, index) => ({
    index,
    startMs: parseLrcTimestamp(line.at) + GRADUATION_LYRICS_OFFSET_MS,
    text: line.text.trim(),
  })).filter((line) => line.text.length > 0);

  const lines: KaraokeLine[] = [];

  for (let i = 0; i < parsed.length; i += 1) {
    const line = parsed[i]!;
    const next = parsed[i + 1];
    const endMs =
      next !== undefined
        ? next.startMs
        : line.startMs + Math.max(2_500, line.text.split(/\s+/).length * 280);

    const tokens = line.text.split(/\s+/).filter(Boolean);
    const duration = Math.max(endMs - line.startMs, tokens.length * 120);
    const words: KaraokeWord[] = tokens.map((text, tokenIndex) => {
      const startMs =
        line.startMs + (duration * tokenIndex) / Math.max(tokens.length, 1);
      const endMsWord =
        line.startMs + (duration * (tokenIndex + 1)) / Math.max(tokens.length, 1);
      return { text, startMs, endMs: endMsWord };
    });

    lines.push({
      index: line.index,
      startMs: line.startMs,
      endMs,
      words,
    });
  }

  cachedLines = lines;
  return lines;
}

export function getActiveKaraokeLineIndex(
  timeMs: number,
  lines: KaraokeLine[],
): number {
  if (timeMs < GRADUATION_INSTRUMENTAL_INTRO_MS || lines.length === 0) {
    return -1;
  }

  let active = -1;
  for (let i = 0; i < lines.length; i += 1) {
    if (timeMs >= lines[i]!.startMs) {
      active = i;
    } else {
      break;
    }
  }
  return active;
}