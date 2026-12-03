import { useEffect, useRef, useState, useCallback, useSyncExternalStore } from "react";
import { detectTier, prefersReducedMotion } from "./tier";

/*
 * Browser-only values are read through useSyncExternalStore: the prerendered HTML and the first
 * (hydrating) client render both use the server value, then React re-renders with the real one.
 * That keeps hydration exact instead of patching mismatched markup.
 */
const mediaStore = (query) => ({
    subscribe: (cb) => {
        const mq = window.matchMedia(query);
        mq.addEventListener?.("change", cb);
        return () => mq.removeEventListener?.("change", cb);
    },
    get: () => window.matchMedia(query).matches,
});
const stores = new Map();
const storeFor = (q) => { if (!stores.has(q)) stores.set(q, mediaStore(q)); return stores.get(q); };

export function useMedia(query) {
    const st = storeFor(query);
    return useSyncExternalStore(st.subscribe, st.get, () => false);
}

export function useReducedMotion() {
    return useMedia("(prefers-reduced-motion: reduce)");
}

const noop = () => () => {};
/** Visual performance tier (see lib/tier.js); 0 on the server and during hydration. */
export function useTier() {
    return useSyncExternalStore(noop, detectTier, () => 0);
}

/** True once the element has been within `margin` of the viewport (or while visible if `once` is false). */
export function useInView({ margin = "200px", once = true, threshold = 0 } = {}) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting) { setInView(true); if (once) io.disconnect(); }
                else if (!once) setInView(false);
            },
            { rootMargin: margin, threshold }
        );
        io.observe(el);
        return () => io.disconnect();
    }, [margin, once, threshold]);
    return [ref, inView];
}

/** Adds `.is-in` to every `.reveal` inside the returned ref once it scrolls into view. */
export function useReveal() {
    const ref = useRef(null);
    useEffect(() => {
        const root = ref.current;
        if (!root) return;
        const items = [...root.querySelectorAll(".reveal, .split, .clip-in, .stagger, .count-in")];
        if (!("IntersectionObserver" in window)) { items.forEach((i) => i.classList.add("is-in")); return; }
        // Elements that start fully clipped (.split, .clip-in) report "not intersecting" in Chrome,
        // so we watch their parent and switch the element itself.
        const watch = new Map();
        items.forEach((el) => {
            const target = el.matches(".split, .clip-in") ? el.parentElement : el;
            if (!watch.has(target)) watch.set(target, []);
            watch.get(target).push(el);
        });
        const io = new IntersectionObserver(
            (es) => es.forEach((e) => {
                if (!e.isIntersecting) return;
                (watch.get(e.target) || []).forEach((el) => el.classList.add("is-in"));
                io.unobserve(e.target);
            }),
            { rootMargin: "0px 0px -8% 0px" }
        );
        watch.forEach((_, target) => io.observe(target));
        return () => io.disconnect();
    }, []);
    return ref;
}

/** Scroll progress (0..1) of a tall section through the viewport, written to a ref and a CSS var. */
/**
 * Scroll progress (0–1) through the element on `ref`, written to `--p` and passed to onProgress.
 * `deps` must change whenever a different element ends up on `ref` (e.g. a layout that switches
 * after hydration), otherwise the listener stays bound to the element of the first render.
 */
export function useSectionProgress(onProgress, deps = []) {
    const ref = useRef(null);
    const cb = useRef(onProgress);
    useEffect(() => { cb.current = onProgress; });
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        let raf = 0;
        const update = () => {
            raf = 0;
            const r = el.getBoundingClientRect();
            const total = r.height - window.innerHeight;
            const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
            el.style.setProperty("--p", p.toFixed(4));
            cb.current?.(p);
        };
        const on = () => { if (!raf) raf = requestAnimationFrame(update); };
        update();
        window.addEventListener("scroll", on, { passive: true });
        window.addEventListener("resize", on);
        return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps);
    return ref;
}


const themeListeners = new Set();
const themeStore = {
    subscribe: (cb) => { themeListeners.add(cb); return () => themeListeners.delete(cb); },
    get: () => document.documentElement.dataset.theme || "system",
};
export function useTheme() {
    const theme = useSyncExternalStore(themeStore.subscribe, themeStore.get, () => "system");
    const systemDark = useMedia("(prefers-color-scheme: dark)");
    const setTheme = useCallback((t) => {
        if (t === "system") delete document.documentElement.dataset.theme;
        else document.documentElement.dataset.theme = t;
        try { t === "system" ? localStorage.removeItem("gdgc-theme") : localStorage.setItem("gdgc-theme", t); } catch { /* storage unavailable */ }
        themeListeners.forEach((cb) => cb());
    }, []);
    const isDark = () => theme === "dark" || (theme === "system" && systemDark);
    return { theme, setTheme, isDark };
}

/**
 * Scroll-driven steps for a pinned section (no scroll hijacking: the page scrolls normally and
 * the section is simply taller than the screen). Writes `--p` (0…count-1, continuous) and `--t`
 * (0…1) on the element, calls `onFrame(p)` for per-item styling, and re-renders only when the
 * nearest step changes. `goTo(k)` scrolls the page to step k.
 */
export function useScrollSteps(count, { enabled = true, onFrame } = {}) {
    const ref = useRef(null);
    const frame = useRef(onFrame);
    const [active, setActive] = useState(0);
    useEffect(() => { frame.current = onFrame; });
    useEffect(() => {
        const el = ref.current;
        if (!el || !enabled) return;
        let raf = 0, last = -1;
        const read = () => {
            raf = 0;
            const r = el.getBoundingClientRect();
            const span = r.height - window.innerHeight;
            const t = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
            const p = t * Math.max(0, count - 1);
            el.style.setProperty("--p", p.toFixed(4));
            el.style.setProperty("--t", t.toFixed(4));
            frame.current?.(p);
            const a = Math.round(p);
            if (a !== last) { last = a; setActive(a); }
        };
        const on = () => { if (!raf) raf = requestAnimationFrame(read); };
        raf = requestAnimationFrame(read);
        window.addEventListener("scroll", on, { passive: true });
        window.addEventListener("resize", on);
        return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
    }, [count, enabled]);
    const goTo = (k) => {
        const el = ref.current;
        if (!el) return;
        const span = el.offsetHeight - window.innerHeight;
        const top = el.getBoundingClientRect().top + window.scrollY + (count > 1 ? (k / (count - 1)) * span : 0) + 2;
        if (window.__lenis) window.__lenis.scrollTo(top, { duration: 1 });
        else window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    };
    return { ref, active, goTo };
}
