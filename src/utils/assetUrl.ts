/**
 * Resolves a file inside `public/` against Vite's configured `base` URL
 * so assets load cleanly both locally and on GitHub Pages (`/portfolio/...`).
 */
export function assetUrl(path: string): string {
  const clean = path.startsWith('/') ? path.slice(1) : path;
  return `${import.meta.env.BASE_URL}${clean}`;
}
