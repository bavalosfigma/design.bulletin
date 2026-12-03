/** GitHub Pages project sites are served under /{repo}; set in next.config env. */
export function withBasePath(path: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  if (/^https?:\/\//i.test(path)) return path;
  return `${base}${path}`;
}