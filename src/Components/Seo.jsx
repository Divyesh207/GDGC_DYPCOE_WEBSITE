import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { metaFor, NOT_FOUND_META } from "@/lib/seo";

const set = (sel, attr, value, make) => {
    let el = document.head.querySelector(sel);
    if (value == null) { el?.remove(); return; }
    if (!el) { el = make(); document.head.appendChild(el); }
    el.setAttribute(attr, value);
};
const meta = (key, name) => () => { const m = document.createElement("meta"); m.setAttribute(key, name); return m; };

/**
 * Keeps <head> in step with client-side navigation. The first load already has the right
 * tags (written at build time by scripts/prerender.mjs); this updates them in place, so
 * there is never a duplicate <title>.
 */
export default function Seo() {
    const { pathname } = useLocation();
    useEffect(() => {
        const m = metaFor(pathname) || NOT_FOUND_META;
        document.title = m.title;
        set('meta[name="description"]', "content", m.description, meta("name", "description"));
        set('meta[name="robots"]', "content", m.noindex ? "noindex" : null, meta("name", "robots"));
        set('link[rel="canonical"]', "href", m.canonical, () => { const l = document.createElement("link"); l.rel = "canonical"; return l; });
        set('meta[property="og:type"]', "content", m.type, meta("property", "og:type"));
        set('meta[property="og:title"]', "content", m.title, meta("property", "og:title"));
        set('meta[property="og:description"]', "content", m.description, meta("property", "og:description"));
        set('meta[property="og:url"]', "content", m.canonical, meta("property", "og:url"));
        set('meta[name="twitter:title"]', "content", m.title, meta("name", "twitter:title"));
        set('meta[name="twitter:description"]', "content", m.description, meta("name", "twitter:description"));
    }, [pathname]);
    return null;
}
