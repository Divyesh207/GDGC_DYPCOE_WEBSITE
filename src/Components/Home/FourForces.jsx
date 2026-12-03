import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FORCES } from "@/data/site";
import { useMedia, useReducedMotion, useReveal, useSectionProgress } from "@/lib/hooks";
import { useScrollContext } from "@/context/ScrollContext";

/**
 * Four Forces manifesto. Desktop: a pinned stage where one word at a time is lit by a
 * sweeping coloured light (scroll) plus a soft pointer light. Mobile/reduced motion:
 * four stacked blocks, each lit once as it enters view.
 */
export default function FourForces() {
    const wide = useMedia("(min-width: 1024px)");
    const reduced = useReducedMotion();
    const pinned = wide && !reduced;
    const [active, setActive] = useState(0);
    const { scrollToId } = useScrollContext();
    const navigate = useNavigate();
    const ref = useSectionProgress((p) => {
        const i = Math.min(3, Math.floor(p * 4));
        setActive((prev) => (prev === i ? prev : i));
    }, [pinned]);
    const revealRef = useReveal();

    const go = (to) => (e) => { e.preventDefault(); if (to.startsWith("#")) scrollToId(to.slice(1)); else navigate(to); };
    const jump = (i) => {
        const el = ref.current;
        if (!el) return;
        const top = el.getBoundingClientRect().top + window.scrollY + ((el.offsetHeight - window.innerHeight) * (i + 0.5)) / 4;
        if (window.__lenis) window.__lenis.scrollTo(top); else window.scrollTo({ top, behavior: "smooth" });
    };
    const onMove = (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
        e.currentTarget.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
    };

    if (!pinned) {
        return (
            <section id="forces" className="forces forces--stack band" ref={revealRef} data-key="#FBBC04" aria-label="Four Forces">
                <div className="wrap">
                    <p className="eyebrow t-mono reveal">What we stand for</p>
                    {FORCES.map((f) => (
                        <article key={f.id} className="force reveal" style={{ "--c": f.color }}>
                            <h2 className="force__word">{f.word}</h2>
                            <p className="t-body-l">{f.line}</p>
                            <a className="btn btn--ghost" href={f.link.to} onClick={go(f.link.to)}>{f.link.label}</a>
                        </article>
                    ))}
                </div>
            </section>
        );
    }

    const f = FORCES[active];
    return (
        <section id="forces" className="forces forces--pin" ref={ref} style={{ "--active": active, "--c": f.color }} data-key={f.hex} aria-label="Four Forces" data-c="FourForces">
            <div className="forces__stage" onPointerMove={onMove}>
                <ol className="forces__rail" aria-label="The four forces">
                    {FORCES.map((x, i) => (
                        <li key={x.id}>
                            <button type="button" aria-current={i === active} style={{ "--c": x.color }} onClick={() => jump(i)}>
                                <i />{x.word}
                            </button>
                        </li>
                    ))}
                </ol>
                <h2 className="force__word force__word--lit" key={f.id} aria-live="polite">{f.word}</h2>
                <p className="t-body-l forces__line" key={f.id + "l"}>{f.line}</p>
                <a className="btn btn--ghost" href={f.link.to} onClick={go(f.link.to)}>{f.link.label}</a>
            </div>
        </section>
    );
}
