import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/tier";

/**
 * Build loader: draws the four bracket arms while fonts load. Never longer than 1.2 s,
 * shown once per session, skipped for reduced motion. Content renders underneath
 * immediately, so it never blocks deep links.
 */
export default function BuildLoader() {
    const [show, setShow] = useState(() => {
        try { return !sessionStorage.getItem("gdgc-loaded") && !prefersReducedMotion(); } catch { return false; }
    });
    const [line, setLine] = useState("resolving community…");

    useEffect(() => {
        if (!show) return;
        try { sessionStorage.setItem("gdgc-loaded", "1"); } catch { /* ignore */ }
        let done = false;
        const finish = () => { if (done) return; done = true; setLine("resolving community… ok"); setTimeout(() => setShow(false), 280); };
        const cap = setTimeout(finish, 1200);
        (document.fonts?.ready || Promise.resolve()).then(() => setTimeout(finish, 650));
        const skip = () => finish();
        window.addEventListener("keydown", skip, { once: true });
        return () => { clearTimeout(cap); window.removeEventListener("keydown", skip); };
    }, [show]);

    if (!show) return null;
    return (
        <div className="loader" aria-hidden="true">
            <svg viewBox="0 0 56 32" width="112" height="64">
                <g strokeWidth="4" strokeLinecap="round" fill="none">
                    <line className="ld ld1" x1="21" y1="4" x2="6" y2="16" stroke="#EA4335" />
                    <line className="ld ld2" x1="6" y1="16" x2="21" y2="28" stroke="#4285F4" />
                    <line className="ld ld3" x1="35" y1="4" x2="50" y2="16" stroke="#34A853" />
                    <line className="ld ld4" x1="50" y1="16" x2="35" y2="28" stroke="#FBBC04" />
                </g>
            </svg>
            <p className="t-mono">{line}</p>
        </div>
    );
}
