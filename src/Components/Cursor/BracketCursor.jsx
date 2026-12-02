import { useEffect, useRef, useState } from "react";
import { canHover, prefersReducedMotion } from "@/lib/tier";
import "./cursor.css";

const CLICKABLE = "a, button, [role='button'], summary, label, select, input[type='range'], input[type='color'], input[type='checkbox'], input[type='radio'], [data-cursor]";
const TEXTUAL = "input:not([type='range']):not([type='color']):not([type='checkbox']):not([type='radio']), textarea, [contenteditable='true']";

/**
 * The cursor is the GDG bracket mark. It follows the pointer exactly (no lag), opens its
 * brackets slightly over clickable things and squeezes them on press. Over text fields the
 * native I-beam returns so typing stays precise. Off on touch devices; with reduced motion
 * the mark stays but its state changes are instant.
 */
export default function BracketCursor() {
    const [enabled] = useState(() => canHover());
    const el = useRef(null);

    useEffect(() => {
        if (!enabled) return;
        const root = document.documentElement;
        root.classList.add("has-bracket-cursor");
        if (prefersReducedMotion()) root.classList.add("cursor-instant");
        const node = el.current;
        let x = -100, y = -100, raf = 0;
        const paint = () => { raf = 0; node.style.transform = `translate3d(${x}px, ${y}px, 0)`; };
        const move = (e) => {
            x = e.clientX; y = e.clientY;
            if (!raf) raf = requestAnimationFrame(paint);
            const t = e.target;
            const textual = t.closest?.(TEXTUAL);
            node.dataset.state = textual ? "hidden" : t.closest?.(CLICKABLE) ? "hover" : "idle";
        };
        const down = () => node.classList.add("is-down");
        const up = () => node.classList.remove("is-down");
        const leave = () => { node.dataset.state = "hidden"; };
        window.addEventListener("pointermove", move, { passive: true });
        window.addEventListener("pointerdown", down, { passive: true });
        window.addEventListener("pointerup", up, { passive: true });
        document.addEventListener("pointerleave", leave);
        window.addEventListener("blur", leave);
        return () => {
            root.classList.remove("has-bracket-cursor", "cursor-instant");
            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerdown", down);
            window.removeEventListener("pointerup", up);
            document.removeEventListener("pointerleave", leave);
            window.removeEventListener("blur", leave);
            cancelAnimationFrame(raf);
        };
    }, [enabled]);

    if (!enabled) return null;
    return (
        <div ref={el} className="bcursor" data-state="hidden" aria-hidden="true">
            <svg viewBox="0 0 56 32" width="28" height="16">
                <g className="bcursor__l" strokeWidth="7" strokeLinecap="round">
                    <line x1="21" y1="4" x2="6" y2="16" stroke="#EA4335" />
                    <line x1="6" y1="16" x2="21" y2="28" stroke="#4285F4" />
                </g>
                <g className="bcursor__r" strokeWidth="7" strokeLinecap="round">
                    <line x1="35" y1="4" x2="50" y2="16" stroke="#34A853" />
                    <line x1="50" y1="16" x2="35" y2="28" stroke="#FBBC04" />
                </g>
            </svg>
        </div>
    );
}
