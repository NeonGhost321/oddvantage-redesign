/**
 * Resolve a public asset against the Vite base path so GitHub Pages
 * (`/oddvantage-redesign/`) and local dev (`/`) both find the file.
 */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL || "/";
  return `${base.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
}
