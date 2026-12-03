import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ORGANISERS } from "@/data/team";
import { ALL_DOMAINS, isRealLink } from "@/data/site";
import { mergedTeam } from "@/lib/teamData";
import { useInView, useReducedMotion, useReveal, useTier } from "@/lib/hooks";
import { useScrollContext } from "@/context/ScrollContext";
import "./people.css";

const loadLanyard = () => import("@/Components/Lanyard/Lanyard");
const Lanyard = lazy(loadLanyard);

function Links({ p }) {
    return (
        <span className="person__links">
            {isRealLink(p.linkedin) && <a href={p.linkedin} target="_blank" rel="noreferrer" ><span aria-hidden="true">in</span><span className="sr-only">{p.name} on LinkedIn</span></a>}
            {isRealLink(p.github) && <a href={p.github} target="_blank" rel="noreferrer" ><span aria-hidden="true">gh</span><span className="sr-only">{p.name} on GitHub</span></a>}
        </span>
    );
}

export function StaticBadge({ image, strap, children, rotate = 0 }) {
    return (
        <div className="sbadge" style={{ "--strap": strap, "--rot": `${rotate}deg` }}>
            <span className="sbadge__strap" />
            <div className="sbadge__card">
                {image ? <img src={image} alt="" loading="lazy" decoding="async" width="360" height="480" /> : null}
                {children}
            </div>
        </div>
    );
}

/**
 * One organiser badge. The 3D badge is prepared ahead of time but held in its intro pose,
 * invisible, until the wall is actually on screen (`released`); then each badge is let go a
 * beat after the previous one and swings down onto the rail.
 * Without WebGL (or reduced motion) the static badge drops in with CSS at the same moment.
 */
function Organiser({ o, live, i, allow3D }) {
    const [ready, setReady] = useState(false);
    const [go, setGo] = useState(false);
    // Each badge watches itself: side by side on desktop they arrive together (and drop in a
    // quick cascade); stacked on phones each one drops as you scroll down to it.
    const [viewRef, released] = useInView({ margin: "0px", threshold: 0.35 });
    useEffect(() => {
        if (!released) return;
        const stacked = window.matchMedia?.("(max-width: 900px)").matches;
        const t = setTimeout(() => setGo(true), stacked ? 0 : i * 220);
        return () => clearTimeout(t);
    }, [released, i]);
    // 3D shows once it is both ready and let go; the still only stands in if 3D isn't there in time.
    const mode = !go ? "waiting" : allow3D && ready ? "live" : "still";
    return (
        <figure className="organiser" style={{ "--strap": o.strapColor }}>
            <div className="organiser__view" data-mode={mode} ref={viewRef}>
                <div className="organiser__still"><StaticBadge image={o.photo} strap={o.strapColor} rotate={[-3, 2, -1.5][i % 3]} /></div>
                {live && (
                    <Suspense fallback={null}>
                        <Lanyard frontImage={o.photo} backImage={o.backImage} linkedin={o.linkedin} github={o.github} onReady={() => setReady(true)}
                            strapColor={o.strapColor} metal="silver" finish="glossy" cardColor="#0b0f17" orientation="portrait" intro hold={!go}
                            size={0.62} strapLength={0.44} strapWidth={0.7} damping={0.52} elasticity={0.52} breeze={0.28} />
                    </Suspense>
                )}
            </div>
            <figcaption>
                <b>{o.name}</b>
                <span className="t-mono">{o.role}</span>
                <Links p={o} />
            </figcaption>
        </figure>
    );
}

/**
 * Organisers as physical lanyard badges, then every domain lead (filterable by team).
 * Loading strategy: the lanyard code and photos are fetched while the visitor is still about
 * two screens away and the 3D badges are built one at a time, held out of sight. Nothing drops
 * until each badge is a third on screen, so the release always happens in front of the visitor.
 */
export default function LanyardWall() {
    const ref = useReveal();
    const reduced = useReducedMotion();
    const tier = useTier();
    const allow3D = tier > 0 && !reduced;
    const [nearRef, near] = useInView({ margin: "1600px 0px" });
    const [mounted, setMounted] = useState(0);
    const [chunkReady, setChunkReady] = useState(false);
    const [yoursRef, yoursIn] = useInView({ margin: "0px", threshold: 0.35 });
    const { scrollToId } = useScrollContext();

    // Warm the cache: code chunk + decoded photos.
    useEffect(() => {
        if (!near) return;
        if (allow3D) loadLanyard().then(() => setChunkReady(true), () => {});
        ORGANISERS.forEach((o) => { const im = new Image(); im.decoding = "async"; im.src = o.photo; im.decode?.().catch(() => {}); });
    }, [near, allow3D]);

    // Mount one WebGL badge at a time (spreads the GPU setup cost over a few frames).
    useEffect(() => {
        if (!near || !allow3D || !chunkReady || mounted >= ORGANISERS.length) return;
        // One badge per idle slot, so each WebGL setup gets its own frame budget.
        const next = () => setMounted((m) => m + 1);
        const id = "requestIdleCallback" in window ? requestIdleCallback(next) : setTimeout(next, 300);
        return () => ("cancelIdleCallback" in window ? cancelIdleCallback(id) : clearTimeout(id));
    }, [near, allow3D, chunkReady, mounted]);

    const leads = useMemo(() => ALL_DOMAINS.flatMap((d) => mergedTeam(d).leads.map((p) => ({ ...p, domain: d }))), []);
    const teams = useMemo(() => ["all", ...new Set(leads.map((l) => l.domain.id))], [leads]);
    const [team, setTeam] = useState("all");
    const [all, setAll] = useState(false);
    const matching = leads.filter((l) => team === "all" || l.domain.id === team);
    const LIMIT = 8;
    const shown = all || team !== "all" ? matching : matching.slice(0, LIMIT);

    return (
        <section id="people" className="band night people" ref={(el) => { ref.current = el; nearRef.current = el; }} data-key="#EA4335" aria-labelledby="people-title" data-c="People">
            <div className="wrap" style={{ "--key": "var(--red)" }}>
                <header className="people__head">
                    <span className="eyebrow t-mono">People</span>
                    <h2 className="t-h1 split" id="people-title">The people who wrote those commits</h2>
                    <p className="t-body-l">Pull a badge to swing it, and flip it to see their links.</p>
                </header>

                <div className="wall">
                    <div className="wall__rail" aria-hidden="true" />
                    <div className="wall__row">
                        {ORGANISERS.map((o, i) => <Organiser key={o.id} o={o} i={i} live={allow3D && i < mounted} allow3D={allow3D} />)}
                        <a href="#join" className="wall__yours" ref={yoursRef} data-released={yoursIn} onClick={(e) => { e.preventDefault(); scrollToId("join"); }}>
                            <span className="wall__yours-strap" />
                            <span className="wall__yours-card"><span className="t-mono">this one’s yours →</span><small>make your member ID</small></span>
                        </a>
                    </div>
                </div>

                {leads.length > 0 && (
                    <div className="leads reveal">
                        <h3 className="t-h3">Domain leads</h3>
                        <div className="leads__filters" role="group" aria-label="Filter leads by team">
                            {teams.map((t) => {
                                const d = ALL_DOMAINS.find((x) => x.id === t);
                                return (
                                    <button key={t} type="button" className="chip" aria-pressed={team === t} style={{ "--c": d?.color }} onClick={() => setTeam(t)}>
                                        <i />{d ? d.shortName || d.name : "All leads"}
                                    </button>
                                );
                            })}
                        </div>
                        <ul className="leads__grid swipe-m swipe-m--2">
                            {shown.map((l) => (
                                <li key={l.domain.id + l.name} className="lead" style={{ "--c": l.domain.color }}>
                                    {l.thumb ? <img src={l.thumb} alt="" loading="lazy" decoding="async" width="56" height="56" /> : <span className="lead__ph" aria-hidden="true">{l.name[0]}</span>}
                                    <div>
                                        <b>{l.name}</b>
                                        <Link to={l.domain.path} className="t-mono">{l.role || "Lead"} · {l.domain.shortName}</Link>
                                    </div>
                                    <Links p={l} />
                                </li>
                            ))}
                        </ul>
                        {team === "all" && matching.length > LIMIT && (
                            <button type="button" className="btn btn--secondary btn--sm leads__more" aria-expanded={all} onClick={() => setAll((v) => !v)}>
                                {all ? "Show fewer" : `Show all ${matching.length} leads`}
                            </button>
                        )}
                        <p className="t-small">Every team page lists its leads and members.</p>
                    </div>
                )}
            </div>
        </section>
    );
}
