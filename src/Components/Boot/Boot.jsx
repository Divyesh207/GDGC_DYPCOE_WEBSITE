import { useEffect } from "react";
import { Mark } from "@/Components/brand/Brand";
import { CHAPTER } from "@/data/site";
import { useBooting } from "./bootStore";
import "./boot.css";

/** Full-screen loading screen shown on the home page while the 3D hero gets ready. */
export default function Boot() {
    const booting = useBooting();
    useEffect(() => {
        if (!booting) return;
        const html = document.documentElement;
        html.classList.add("is-booting");
        if (!window.location.hash) window.scrollTo(0, 0);
        window.__lenis?.stop();
        return () => { html.classList.remove("is-booting"); window.__lenis?.start(); };
    }, [booting]);
    return (
        <div className="boot" data-done={!booting} role="status" aria-live="polite">
            <div className="boot__inner">
                <Mark size={44} className="boot__mark" />
                <p className="t-mono boot__name">{CHAPTER.name} · {CHAPTER.college}</p>
                <span className="boot__bar" aria-hidden="true"><i /></span>
                <span className="sr-only">{booting ? "Loading" : ""}</span>
            </div>
        </div>
    );
}
