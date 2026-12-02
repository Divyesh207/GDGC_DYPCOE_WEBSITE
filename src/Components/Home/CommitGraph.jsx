import { useEffect, useRef, useState } from "react";
import { BRANCHES, TIMELINE } from "@/data/timeline";
import { useReducedMotion, useReveal, useScrollSteps } from "@/lib/hooks";

const colourOf = (b) => BRANCHES.find((x) => x.id === b)?.color || "var(--blue)";

/**
 * The chapter's journey as a timeline: a track of milestones (all sourced) and a large editorial
 * panel. The section stays on screen while you scroll through it and moves to the next milestone
 * on its own; clicking a milestone or the arrows scrolls to it. With reduced motion it's a plain
 * click-through timeline instead.
 */
export default function CommitGraph() {
    const ref = useReveal();
    const reduced = useReducedMotion();
    const [picked, setPicked] = useState(0);
    const steps = useScrollSteps(TIMELINE.length, { enabled: !reduced });
    const last = TIMELINE.length - 1;
    const i = reduced ? picked : Math.min(last, steps.active);
    const m = TIMELINE[i];
    const track = useRef(null);
    // On phones the milestone track scrolls sideways: keep the current one in view.
    useEffect(() => {
        const t = track.current, b = t?.children[i + 1];
        if (t && b && t.scrollWidth > t.clientWidth) t.scrollTo({ left: b.offsetLeft - t.clientWidth / 2 + b.offsetWidth / 2, behavior: "smooth" });
    }, [i]);
    const go = (n) => { const k = Math.max(0, Math.min(last, n)); if (reduced) setPicked(k); else steps.goTo(k); };
    const onKey = (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1); }
    };

    return (
        <section id="story" className="band night journey" ref={ref} data-key="#4285F4" aria-labelledby="story-title" data-c="Journey">
            <div className={reduced ? "" : "journey__scroller"} ref={reduced ? undefined : steps.ref} style={reduced ? undefined : { height: `calc(${TIMELINE.length} * 60vh + 100svh)` }}>
            <div className="wrap journey__stage">
                <header className="journey__head">
                    <span className="eyebrow t-mono">Our journey</span>
                    <h2 className="t-h1 split" id="story-title">How we got here</h2>
                    <p className="t-body-l">The 2025–26 chapter, milestone by milestone. Every entry links to where it was published.</p>
                </header>

                <div className="journey__track reveal" ref={track} role="tablist" aria-label="Milestones" onKeyDown={onKey} style={reduced ? { "--fill": `${(i / last) * 100}%` } : undefined}>
                    <span className="journey__line" aria-hidden="true"><i /></span>
                    {TIMELINE.map((t, k) => (
                        <button key={t.id} type="button" role="tab" aria-selected={k === i} tabIndex={k === i ? 0 : -1}
                            className="journey__stop" data-past={k <= i} style={{ "--c": colourOf(t.branch) }} onClick={() => go(k)}>
                            <i aria-hidden="true" />
                            <span className="t-mono">{t.date}</span>
                        </button>
                    ))}
                </div>

                <article className="journey__panel" key={m.id} role="tabpanel" style={{ "--c": colourOf(m.branch) }} aria-live="polite">
                    <div className="journey__when">
                        <span className="t-mono">{String(i + 1).padStart(2, "0")} / {String(TIMELINE.length).padStart(2, "0")}</span>
                        <b>{m.date}</b>
                        {m.tag && <em className="t-mono">{m.tag}</em>}
                    </div>
                    <div className="journey__what">
                        <h3>{m.title}</h3>
                        <p className="t-body-l">{m.detail}</p>
                        <p className="t-mono journey__src">Source: {m.url ? <a href={m.url} target="_blank" rel="noreferrer">{m.source} ↗</a> : m.source}</p>
                    </div>
                    {m.stat && (
                        <div className="journey__stat">
                            <b>{m.stat.value.toLocaleString("en-IN")}</b>
                            <span className="t-mono">{m.stat.label}</span>
                        </div>
                    )}
                </article>

                <div className="journey__nav">
                    <button type="button" className="btn btn--secondary btn--sm" onClick={() => go(i - 1)} disabled={i === 0}>← Earlier</button>
                    <button type="button" className="btn btn--sm" onClick={() => go(i + 1)} disabled={i === last}>Later →</button>
                    <span className="t-mono journey__hint">{reduced ? "or use ← → keys" : i < last ? "keep scrolling for the next one ↓" : "and that’s where we are today"}</span>
                </div>
            </div>
            </div>
        </section>
    );
}
