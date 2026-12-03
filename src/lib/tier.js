/**
 * Visual performance tier.
 *  0 = static SVG/CSS (reduced motion, save-data, no WebGL, low memory/cores)
 *  1 = light 3D (touch devices, < 8 GB memory)
 *  2 = full 3D
 * Override for QA with ?tier=0|1|2.
 */
export function prefersReducedMotion() {
    return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Cheap feature check. Creating a real WebGL context here would start the GPU process during
 * hydration (about 700 ms of main-thread time on a throttled phone), so the scenes themselves
 * handle a context that fails to start.
 */
export function hasWebGL2() {
    return typeof window !== "undefined" && typeof window.WebGL2RenderingContext === "function";
}

let cached = null;
export function detectTier() {
    if (cached !== null) return cached;
    if (typeof window === "undefined") return 0;
    const q = new URLSearchParams(window.location.search).get("tier");
    if (q === "0" || q === "1" || q === "2") return (cached = Number(q));
    const nav = navigator;
    const mem = nav.deviceMemory ?? 8;
    const cores = nav.hardwareConcurrency ?? 8;
    const save = nav.connection?.saveData === true;
    if (prefersReducedMotion() || save || mem < 4 || cores < 4 || !hasWebGL2()) return (cached = 0);
    const coarse = window.matchMedia?.("(pointer: coarse)").matches;
    if (coarse || mem < 8) return (cached = 1);
    return (cached = 2);
}

export function canHover() {
    return typeof window !== "undefined" && window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
}
