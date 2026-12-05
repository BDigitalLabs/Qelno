const base = import.meta.env.BASE_URL.replace(/\/+$/, "");

/** Prefix a site-root path with the configured Astro base path. */
export function withBase(path: string): string {
  return `${base}${path}`;
}
