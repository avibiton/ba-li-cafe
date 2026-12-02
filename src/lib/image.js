const MEDIA_HOST = "media.base44.com";

/**
 * Returns an on-the-fly resized variant of a media.base44.com image.
 * The originals there are full camera files (often 10MB+), while the host
 * can serve a resized copy in the tens of KB. Other hosts pass through.
 */
export function sizedImage(url, width, height, quality = 70) {
  if (!url || typeof url !== "string") return url;
  if (!url.includes(MEDIA_HOST) || url.includes("/v1/")) return url;
  return `${url}/v1/fill/w_${width},h_${height},al_c,q_${quality}/file.jpg`;
}

/** Builds a responsive srcset from [width, height, quality] variants. */
export function imageSrcSet(url, variants) {
  return variants
    .map(([w, h, q]) => `${sizedImage(url, w, h, q)} ${w}w`)
    .join(", ");
}