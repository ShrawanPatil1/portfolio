/**
 * Resolve a file from `public/` against Vite's configured base path.
 * Works for both the local dev server and the GitHub Pages subpath.
 */
export function assetUrl(path: string): string {
  const clean = path.replace(/^\/+/, "");
  return `${import.meta.env.BASE_URL}${clean}`;
}
