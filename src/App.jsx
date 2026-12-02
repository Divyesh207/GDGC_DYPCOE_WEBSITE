import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import BracketNav from "./Components/Nav/BracketNav";
import ClosingFooter from "./Components/Footer/ClosingFooter";
import BuildLoader from "./Components/Loader/BuildLoader";
import BracketCursor from "./Components/Cursor/BracketCursor";
import { FragmentsProvider } from "./Components/Fragments/Fragments";
import { ClickBurst, MagneticButtons, HeadingReveal, ScrollProgress, TiltCards } from "./Components/Motion/Motion";
import { useFragments } from "./Components/Fragments/context";
import { useScrollContext } from "./context/ScrollContext";
import { canHover, prefersReducedMotion } from "./lib/tier";
import "./styles/shell.css";

function Shortcuts() {
    const { find } = useFragments();
    useEffect(() => {
        // Console recruiter + red fragment.
        window.gdgc = Object.freeze({ fragment: () => { find("red"); return "Red fragment found. Three to go."; } });
        console.log(
            "%c< >%c  You read source. The Web team wants you.\n%cRun gdgc.fragment() to collect a hidden fragment.",
            "color:#4285F4;font:700 20px monospace", "font:600 13px sans-serif", "color:#6B7080;font:12px monospace"
        );
        // X toggles X-ray mode (component outlines).
        const onKey = (e) => {
            const tag = e.target?.tagName;
            if (tag === "INPUT" || tag === "TEXTAREA" || e.target?.isContentEditable || e.metaKey || e.ctrlKey || e.altKey) return;
            if (e.key === "x" || e.key === "X") document.documentElement.classList.toggle("xray");
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [find]);
    return null;
}

function SmoothScroll() {
    useEffect(() => {
        if (!canHover() || prefersReducedMotion()) return;
        let lenis, raf = 0, alive = true;
        import("lenis").then(({ default: Lenis }) => {
            if (!alive) return;
            lenis = new Lenis({ lerp: 0.12, anchors: true });
            window.__lenis = lenis;
            const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
            raf = requestAnimationFrame(loop);
        });
        return () => { alive = false; cancelAnimationFrame(raf); lenis?.destroy(); delete window.__lenis; };
    }, []);
    return null;
}

function PageFallback() {
    return <div className="page-fallback" aria-busy="true"><span className="t-mono">loading…</span></div>;
}

export default function App() {
    const { footerRef } = useScrollContext();
    // Remount the nav on every navigation (including browser back/forward) so menus, sheets
    // and the search palette never survive a page change.
    const { key } = useLocation();
    return (
        <FragmentsProvider>
            <a className="skip-link" href="#main">Skip to content</a>
            <BuildLoader />
            <BracketNav key={key} />
            <main id="main">
                <Suspense fallback={<PageFallback />}>
                    <Outlet />
                </Suspense>
            </main>
            <div ref={footerRef} id="footer">
                <ClosingFooter />
            </div>
            <BracketCursor />
            <ScrollProgress />
            <MagneticButtons />
            <TiltCards />
            <HeadingReveal />
            <ClickBurst />
            <Shortcuts />
            <SmoothScroll />
            <Analytics />
        </FragmentsProvider>
    );
}
