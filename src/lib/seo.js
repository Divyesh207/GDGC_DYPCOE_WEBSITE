/**
 * Page metadata for every route, shared by the client (<Seo/>) and the build-time
 * prerender script, so the title a search engine indexes is the one a visitor sees.
 */
import { ALL_DOMAINS, ABOUT_TEXT, CHAPTER } from "@/data/site";
import { TEAM_CONTENT } from "@/data/teams";
import { verifiedEvents, formatDate } from "@/data/events";

export const SITE_URL = "https://gdgc-dypcoe-website.vercel.app";
export const SITE_NAME = "GDG on Campus DYPCOE";
export const OG_IMAGE = `${SITE_URL}/og.jpg`;

const BRAND = `${SITE_NAME}`;
const DEFAULT_DESC =
    "GDG on Campus at D. Y. Patil College of Engineering, Akurdi, Pune. A free student developer community with eleven teams: build, explore, innovate and connect.";

const clip = (s, n = 160) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)) + "…");

/** Every indexable path (also the prerender and sitemap list). */
export function allRoutes() {
    return [
        "/",
        "/teams",
        ...ALL_DOMAINS.map((d) => d.path),
        "/events",
        ...verifiedEvents().map((e) => `/events/${e.id}`),
        "/event-registration",
        "/about",
    ];
}

/** Metadata for a pathname, or null when the path is not a page (→ 404). */
export function metaFor(pathname) {
    const path = pathname.replace(/\/+$/, "") || "/";
    const page = (title, description, extra = {}) => ({
        title: title ? `${title} · ${BRAND}` : `${BRAND} · Build. Explore. Innovate. Connect.`,
        description: clip(description || DEFAULT_DESC),
        canonical: SITE_URL + (path === "/" ? "/" : path),
        image: OG_IMAGE,
        type: "website",
        ...extra,
    });

    if (path === "/") return page(null, DEFAULT_DESC);
    if (path === "/teams") return page("Teams", `Eleven teams at ${CHAPTER.name} ${CHAPTER.college}, from web, AI/ML and cloud to design, media and PR. Try what each team does, or find yours in three questions.`);
    if (path === "/events") return page("Events", `Workshops, talks and hackathons by ${SITE_NAME}. Upcoming events, RSVPs and the archive of past events.`);
    if (path === "/event-registration") return page("Register for an event", `How to RSVP for ${SITE_NAME} events: join the chapter for free on the GDG community page, then RSVP to the event there.`);
    if (path === "/about") return page("About", ABOUT_TEXT);

    const team = ALL_DOMAINS.find((d) => d.path === path);
    if (team) {
        const c = TEAM_CONTENT[team.id] || {};
        return page(team.name, `${c.tagline || ""} ${c.intro || ""}`.trim());
    }
    const ev = path.startsWith("/events/") && verifiedEvents().find((e) => `/events/${e.id}` === path);
    if (ev) {
        const when = formatDate(ev.date, { day: "numeric", month: "long", year: "numeric" });
        return page(ev.title, `${when}${ev.venue ? ` · ${ev.venue}` : ""}. ${ev.summary || ""}`, { type: "article" });
    }
    return null;
}

export const NOT_FOUND_META = {
    title: `Page not found · ${BRAND}`,
    description: DEFAULT_DESC,
    canonical: null,
    image: OG_IMAGE,
    type: "website",
    noindex: true,
};

/** <head> tags as an HTML string (used by the prerender script). */
export function headTags(m) {
    const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
    return [
        `<title>${esc(m.title)}</title>`,
        `<meta name="description" content="${esc(m.description)}" />`,
        m.noindex ? `<meta name="robots" content="noindex" />` : "",
        m.canonical ? `<link rel="canonical" href="${esc(m.canonical)}" />` : "",
        `<meta property="og:site_name" content="${esc(SITE_NAME)}" />`,
        `<meta property="og:type" content="${esc(m.type)}" />`,
        `<meta property="og:title" content="${esc(m.title)}" />`,
        `<meta property="og:description" content="${esc(m.description)}" />`,
        m.canonical ? `<meta property="og:url" content="${esc(m.canonical)}" />` : "",
        `<meta property="og:image" content="${esc(m.image)}" />`,
        `<meta property="og:image:width" content="1200" />`,
        `<meta property="og:image:height" content="630" />`,
        `<meta property="og:image:alt" content="${esc(SITE_NAME)}: Build. Explore. Innovate. Connect." />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<meta name="twitter:title" content="${esc(m.title)}" />`,
        `<meta name="twitter:description" content="${esc(m.description)}" />`,
        `<meta name="twitter:image" content="${esc(m.image)}" />`,
    ].filter(Boolean).join("\n    ");
}
