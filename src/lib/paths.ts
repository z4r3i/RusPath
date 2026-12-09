/**
 * Builds a URL for a page in the static export.
 *
 * NEXT_PUBLIC_BASE_PATH is empty for local preview and "/RusPath" on GitHub Pages.
 * With trailingSlash enabled, page URLs must end in "/" (before query/hash).
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function appPath(path: string): string {
  const match = path.match(/^([^?#]*)([?#].*)?$/);
  let pathname = match?.[1] || "/";
  const suffix = match?.[2] || "";

  if (!pathname.startsWith("/")) pathname = `/${pathname}`;
  if (pathname !== "/" && !pathname.endsWith("/")) pathname += "/";

  const base = BASE_PATH.replace(/\/$/, "");
  if (base && (pathname === base || pathname.startsWith(`${base}/`))) {
    return `${pathname}${suffix}`;
  }

  return `${base}${pathname}${suffix}`;
}
