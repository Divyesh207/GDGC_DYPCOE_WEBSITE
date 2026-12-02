import { StrictMode, lazy, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";

import "./index.css";
import App from "./App.jsx";
import Home from "./pages/Home";
import { ScrollProvider } from "./context/ScrollContext";

// Secondary routes are code-split so the homepage ships only what it needs.
const Tech = lazy(() => import("./pages/Tech"));
const NonTech = lazy(() => import("./pages/NonTech"));
const AllEvents = lazy(() => import("./pages/AllEventsPage"));
const AboutUs = lazy(() => import("./pages/AboutUs"));
const EventRegistration = lazy(() => import("./pages/EventRegistration"));
const NotFound = lazy(() => import("./pages/NotFound"));

function ScrollToTop() {
    const { pathname, hash } = useLocation();
    useEffect(() => {
        if (hash && !hash.startsWith("#badge=")) {
            const id = decodeURIComponent(hash.slice(1));
            const t = setTimeout(() => {
                const el = document.getElementById(id);
                if (el) el.scrollIntoView({ behavior: "smooth" });
            }, 60);
            return () => clearTimeout(t);
        }
        if (!hash) window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }, [pathname, hash]);
    return null;
}

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <ScrollProvider>
                <ScrollToTop />
                <Routes>
                    <Route path="/" element={<App />}>
                        <Route index element={<Home />} />
                        <Route path="/teams/tech/:teamParam" element={<Tech />} />
                        <Route path="/teams/tech" element={<Tech />} />
                        <Route path="/teams/nonTech/:teamParam" element={<NonTech />} />
                        <Route path="/teams/nonTech" element={<NonTech />} />
                        <Route path="allEvents" element={<AllEvents />} />
                        <Route path="event-registration" element={<EventRegistration />} />
                        <Route path="about" element={<AboutUs />} />
                        <Route path="*" element={<NotFound />} />
                    </Route>
                </Routes>
            </ScrollProvider>
        </BrowserRouter>
    </StrictMode>,
);
