/**
 * Media helpers for assets hosted on Cloudflare (R2 / custom domain).
 *
 * NEXT_PUBLIC_MEDIA_URL is inlined at build time, so these helpers work in
 * both Server and Client Components.
 */

const MEDIA_BASE_URL = (process.env.NEXT_PUBLIC_MEDIA_URL ?? "").replace(
  /\/+$/,
  "",
);

const ABSOLUTE_URL = /^(https?:)?\/\//i;

/** Optional Cloudflare Image Transformations (`/cdn-cgi/image/...`). */
export interface MediaTransformOptions {
  width?: number;
  height?: number;
  quality?: number;
  fit?: "scale-down" | "contain" | "cover" | "crop" | "pad";
  format?: "auto" | "avif" | "webp" | "jpeg";
}

function buildTransformString(options?: MediaTransformOptions): string {
  if (!options) return "";
  return Object.entries(options)
    .filter(([, value]) => value !== undefined && value !== "")
    .map(([key, value]) => `${key}=${value}`)
    .join(",");
}

/** True when a media base URL has been configured. */
export const isMediaConfigured = MEDIA_BASE_URL.length > 0;

/**
 * Build a full media URL from a relative asset path.
 *
 * - Returns `null` for empty input so callers can render a fallback.
 * - Absolute URLs are returned unchanged.
 * - Pass `options` to use Cloudflare Image Transformations (requires
 *   Image Transformations to be enabled on the zone).
 *
 * @example
 * getMediaUrl("places/petra/cover.jpg")
 * // → https://media.example.com/places/petra/cover.jpg
 *
 * getMediaUrl("places/petra/cover.jpg", { width: 800, format: "auto" })
 * // → https://media.example.com/cdn-cgi/image/width=800,format=auto/places/petra/cover.jpg
 */
export function getMediaUrl(
  path?: string | null,
  options?: MediaTransformOptions,
): string | null {
  if (!path) return null;
  if (ABSOLUTE_URL.test(path)) return path;

  const cleanPath = path.replace(/^\/+/, "");

  // No CDN configured: fall back to the local /public folder.
  if (!isMediaConfigured) return `/${cleanPath}`;

  const transforms = buildTransformString(options);
  if (!transforms) return `${MEDIA_BASE_URL}/${cleanPath}`;

  // Transformations must live at the zone root, before the asset path.
  const { origin, pathname } = new URL(MEDIA_BASE_URL);
  const basePath = pathname.replace(/^\/+|\/+$/g, "");
  const sourcePath = basePath ? `${basePath}/${cleanPath}` : cleanPath;
  return `${origin}/cdn-cgi/image/${transforms}/${sourcePath}`;
}
