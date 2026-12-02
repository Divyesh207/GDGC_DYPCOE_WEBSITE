import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { SectionHead } from "@/Components/brand/Brand";
import { ALL_DOMAINS } from "@/data/site";
import { ACTIVITY, TEAM_CONTENT } from "@/data/teams";
import { useInView, useMedia, useReducedMotion, useReveal } from "@/lib/hooks";
import "./playground.css";

function Row({ x, n, focus, setFocus }) {
    const XIcon = x.icon;
    return (
        <li style={{ "--c": x.color, "--i": n - 1 }} data-team={x.id}>
            <Link to={x.path} viewTransition className="tix__row" data-on={x.id === focus}
                onMouseEnter={() => setFocus(x.id)} onFocus={() => setFocus(x.id)}>
                <span className="tix__n t-mono">{String(n).padStart(2, "0")}</span>
                <span className="tix__icon">{XIcon && <XIcon aria-hidden="true" />}</span>
                <span className="tix__name" style={{ viewTransitionName: `team-title-${x.id}` }}>{x.shortName || x.name}</span>
                <span className="tix__pitch">{TEAM_CONTENT[x.id].tagline}</span>
                <span className="tix__go" aria-hidden="true">→</span>
            </Link>
        </li>
    );
}

const CYCLE = 3200;

/**
 * Team index: an editorial list of all eleven teams. Hovering or focusing a row previews the team
 * (identity, one-line pitch and the activity you can try); clicking opens its page with a view transition.
 * Motion: rows sweep in one by one; on desktop the preview walks through the teams by itself (a timer
 * bar shows when it moves on) until you point at the list; on phones the row in the middle of the
 * screen lights up as you scroll.
 */
export default function DomainPlayground() {
    const ref = useReveal();
    const [focus, setFocus] = useState("webDevelopmentTeam");
    const [paused, setPaused] = useState(false);
    const wide = useMedia("(min-width: 961px)");
    const reduced = useReducedMotion();
    const [viewRef, inView] = useInView({ margin: "0px", threshold: 0.3, once: false });
    const listRef = useRef(null);
    const d = ALL_DOMAINS.find((x) => x.id === focus);
    const c = TEAM_CONTENT[focus];
    const Icon = d.icon;

    const tech = ALL_DOMAINS.filter((x) => x.category === "tech");
    const non = ALL_DOMAINS.filter((x) => x.category === "nonTech");
    const order = [...tech, ...non];
    const cycling = wide && !reduced && inView && !paused;

    // Desktop: when the timer bar fills, move on to the next team (the bar pauses with the cycle,
    // so the switch always lands exactly when the bar is full).
    const next = () => setFocus((f) => order[(order.findIndex((x) => x.id === f) + 1) % order.length].id);

    // Phones: the row crossing the middle of the screen becomes the active one.
    useEffect(() => {
        const list = listRef.current;
        if (wide || !list || !("IntersectionObserver" in window)) return;
        const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setFocus(e.target.dataset.team); }),
            { rootMargin: "-45% 0px -50% 0px" });
        list.querySelectorAll("li[data-team]").forEach((li) => io.observe(li));
        return () => io.disconnect();
    }, [wide]);

    return (
        <section id="playground" className="band band--tint tix" ref={(el) => { ref.current = el; viewRef.current = el; }} data-key="#4285F4" aria-labelledby="pg-title" data-c="TeamIndex">
            <div className="wrap tix__grid">
                <div className="tix__side">
                    <SectionHead eyebrow="Our teams" title="Eleven teams. Find yours." id="pg-title">
                        Every member joins a team. Each team page has a short activity that shows what the team actually does.
                    </SectionHead>
                    <div className={`tix__preview motif motif--${c.experience}`} style={{ "--c": d.color }} aria-live="polite"
                        onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
                        <span className="tix__watermark" aria-hidden="true" key={focus + "w"}>{Icon && <Icon />}</span>
                        <div className="tix__preview-body" key={focus}>
                            <span className="tix__preview-icon">{Icon && <Icon aria-hidden="true" />}</span>
                            <p className="t-mono">{d.category === "tech" ? "Tech team" : "Non-tech team"} · try: {ACTIVITY[c.experience]}</p>
                            <p className="tix__preview-name">{d.name}</p>
                            <p className="t-small">{c.intro}</p>
                            <Link to={d.path} viewTransition className="btn btn--sm"><span className="br">&lt;</span>Open the team<span className="br">&gt;</span></Link>
                        </div>
                        {wide && !reduced && (
                            <span className="tix__timer" aria-hidden="true" data-run={cycling}>
                                <i key={focus} style={{ animationDuration: `${CYCLE}ms` }} onAnimationEnd={next} />
                            </span>
                        )}
                        <span className="tix__count t-mono" aria-hidden="true">{String(order.findIndex((x) => x.id === focus) + 1).padStart(2, "0")} / {order.length}</span>
                    </div>
                </div>
                <div className="tix__lists reveal" ref={listRef} onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
                    <p className="t-mono tix__group">Tech</p>
                    <ol className="tix__list">{tech.map((x, i) => <Row key={x.id} x={x} n={i + 1} focus={focus} setFocus={setFocus} />)}</ol>
                    <p className="t-mono tix__group">Non-tech</p>
                    <ol className="tix__list">{non.map((x, i) => <Row key={x.id} x={x} n={tech.length + i + 1} focus={focus} setFocus={setFocus} />)}</ol>
                </div>
            </div>
        </section>
    );
}
