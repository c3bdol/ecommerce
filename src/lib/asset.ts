/**
 * Single source of truth for static-asset URLs.
 *
 * Vite only rewrites asset URLs that pass *through* the bundler (`import`
 * statements, `url()` in CSS, tags in index.html). Plain string literals
 * such as `"/assets/covers/x.svg"` are opaque to it and ship verbatim, so on
 * a project site served under a sub-path they resolve to
 * `https://user.github.io/assets/...` instead of
 * `https://user.github.io/ecommerce/assets/...` and 404 — every image hidden.
 *
 * Route every asset path through `assetUrl()` instead of hard-coding
 * root-absolute strings. It prefixes the resolved Vite `base`, is idempotent
 * (already-prefixed paths are left alone), and passes external / blob / data
 * URLs (e.g. Firebase profile photos, user uploads) through untouched.
 * That also repairs legacy values persisted in localStorage by older builds.
 */
const BASE_URL: string = import.meta.env.BASE_URL || '/';

const EXTERNAL = /^(?:[a-z][a-z0-9+.-]*:)?\/\//i; // http:, https:, //cdn...

export function assetUrl(path?: string | null): string {
  if (!path) return path ?? '';
  if (EXTERNAL.test(path) || /^(?:data|blob|mailto|tel):/i.test(path)) return path;
  if (BASE_URL !== '/' && (path === BASE_URL || path.startsWith(BASE_URL))) return path;
  return path.startsWith('/') ? `${BASE_URL}${path.slice(1)}` : `${BASE_URL}${path}`;
}

/** Router basename matching the deployment base ("/ecommerce", or "/" at a domain root). */
export const ROUTER_BASENAME = BASE_URL.replace(/\/$/, '') || '/';
