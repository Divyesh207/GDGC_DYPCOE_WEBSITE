/**
 * Image delivery helpers.
 * Team photos are uploaded to Cloudinary at camera size (2–4 MB). Cloudinary can resize,
 * re-encode (AVIF/WebP) and face-crop on the fly through URL transformations, so every
 * consumer asks for the size it actually renders instead of downloading the original.
 */
const CLD = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?!(?:[a-z]_[^/]*,?)+\/)(.*)$/;

/** Resized, auto-format, auto-quality URL for a Cloudinary upload; other URLs pass through. */
export function cld(url, width, { square = false } = {}) {
    if (!url || typeof url !== "string") return url;
    const m = url.match(CLD);
    if (!m) return url;
    const t = square ? `c_fill,g_face,w_${width},h_${width}` : `c_limit,w_${width}`;
    return `${m[1]}f_auto,q_auto,${t}/${m[2]}`;
}
