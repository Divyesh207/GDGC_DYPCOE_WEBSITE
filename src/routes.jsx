import { lazy, useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { ScrollProvider, scrollToEl } from "./context/ScrollContext";
import App from "./App.jsx";
import Home from "./pages/Home";

/**
 * A code-split page. Rendered through React.lazy until its chunk has loaded, then directly.
 * main.jsx loads the current page's chunk before hydrating, so hydration never suspends: a
 * suspended boundary would swap the prerendered page for the loading fallback and back
 * (a large layout shift).
 */
function page(load) {
    let Loaded = null;
    const Lazy = lazy(() => load().then((m) => { Loaded = m.default; return m; }));
    function Page(props) {
        return Loaded ? <Loaded {...props} /> : <Lazy {...props} />;
    }
    Page.preload = () => load().then((m) => { Loaded = m.default; });
    return Page;
}

// Secondary routes are code-split so the homepage ships only what it needs.
// Each one is prerendered at build time, so the split never delays the first paint.
const TeamsIndex = page(() => import("./pages/TeamsIndex"));
const Tech = page(() => import("./pages/Tech"));
const NonTech = page(() => import("./pages/NonTech"));
const AllEvents = page(() => import("./pages/AllEventsPage"));
const EventDetail = page(() => import("./pages/EventDetail"));
const AboutUs = page(() => import("./pages/AboutUs"));
const EventRegistration = page(() => import("./pages/EventRegistration"));
const NotFound = page(() => import("./pages/NotFound"));

/** Loads the chunk for a URL path (used before hydration). Resolves for the home page too. */
// Kept next to the route table it mirrors; a full reload on edits to this file is fine.
// eslint-disable-next-line react-refresh/only-export-components
export function preloadRoute(pathname) {
    const p = pathname.replace(/\/+$/, "") || "/";
    if (p === "/") return Promise.resolve();
    if (p === "/teams") return TeamsIndex.preload();
    if (p.startsWith("/teams/tech")) return Tech.preload();
    if (p.startsWith("/teams/nonTech")) return NonTech.preload();
    if (p === "/events") return AllEvents.preload();
    if (p.startsWith("/events/")) return EventDetail.preload();
    if (p === "/about") return AboutUs.preload();
    if (p === "/event-registration") return EventRegistration.preload();
    return NotFound.preload();
}

function ScrollToTop() {
    const { pathname, hash } = useLocation();
    useEffect(() => {
        if (hash && !hash.startsWith("#badge=")) {
            const id = decodeURIComponent(hash.slice(1));
            const t = setTimeout(() => scrollToEl(document.getElementById(id)), 60);
            return () => clearTimeout(t);
        }
        if (!hash) window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }, [pathname, hash]);
    return null;
}

/** The app inside a router: shared by the browser entry (main.jsx) and the prerenderer (entry-server.jsx). */
export default function AppRoutes() {
    return (
        <ScrollProvider>
        <ScrollToTop />
        <Routes>
            <Route path="/" element={<App />}>
                <Route index element={<Home />} />
                <Route path="teams" element={<TeamsIndex />} />
                <Route path="teams/tech" element={<Tech />} />
                <Route path="teams/tech/:teamParam" element={<Tech />} />
                <Route path="teams/nonTech" element={<NonTech />} />
                <Route path="teams/nonTech/:teamParam" element={<NonTech />} />
                <Route path="events" element={<AllEvents />} />
                <Route path="events/:eventId" element={<EventDetail />} />
                <Route path="allEvents" element={<Navigate to="/events" replace />} />
                <Route path="event-registration" element={<EventRegistration />} />
                <Route path="about" element={<AboutUs />} />
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
        </ScrollProvider>
    );
}
