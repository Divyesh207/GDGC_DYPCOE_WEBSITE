import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Btn, Chevron } from "@/Components/brand/Brand";
import { CHAPTER, PULSE, ALL_DOMAINS } from "@/data/site";
import { useReducedMotion, useTier } from "@/lib/hooks";
import { detectTier } from "@/lib/tier";
import { setBooting, useBooting } from "@/Components/Boot/bootStore";
import { useScrollContext } from "@/context/ScrollContext";
import "./portal.css";

const PortalScene = lazy(() => import("./PortalScene"));
const WORDS = [["Build.", "var(--blue)"], ["Explore.", "var(--green)"], ["Innovate.", "var(--yellow)"], ["Connect.", "var(--red)"]];
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const easeOut = (t) => 1 - (1 - t) ** 3;

/**
 * Bracket Portal hero, in three acts driven by scroll through a tall section with a sticky stage:
 *  1. Rest (0–0.12): the pair floats, headline and CTAs.
 *  2. Opening (0.12–0.6): the headline lifts away, the brackets part and turn towards the camera,
 *     and a ring of Google-coloured light opens between them.
 *  3. Passage (0.45–1): the camera pushes through the gate, the brackets sweep past on both sides
 *     and the opening fills the screen, handing straight over to the Four Forces section.
 * Tier 0 renders the brackets as CSS 3D doors; tiers 1/2 use a lazy WebGL scene.
 */
export default function BracketPortal() {
    const reduced = useReducedMotion();
    const detected = useTier();
    const [failed, setFailed] = useState(null); // tier to fall back to if WebGL fails at runtime
    const tier = failed ?? detected;
    const [ready, setReady] = useState(false);
    const [load3D, setLoad3D] = useState(false);
    const [visible, setVisible] = useState(true);
    const section = useRef(null);
    const progress = useRef(0);
    const pointer = useRef({ x: 0, y: 0 });
    const { scrollToId } = useScrollContext();

    // The WebGL brackets load straight away on every device that can run them (phones included).
    useEffect(() => { if (tier >= 1) setLoad3D(true); }, [tier]);

    // Loading screen (Components/Boot): stays up until the 3D brackets have drawn their first
    // frame, so visitors never see the flat fallback swap to 3D. It also ends when 3D is not
    // available (reduced motion, no WebGL, a failed context) or after 6 s at most.
    const booting = useBooting();
    useEffect(() => {
        // No loader without 3D, or when the visitor arrives at a section further down (/#faq).
        if (reduced || detectTier() === 0 || window.location.hash) { setBooting(false); return; }
        setBooting(true); // coming back to the home page from another page
        const t = setTimeout(() => setBooting(false), 6000);
        return () => clearTimeout(t);
    }, [reduced]);
    useEffect(() => { if (ready || failed !== null) setBooting(false); }, [ready, failed]);
    useEffect(() => () => setBooting(false), []);

    // Scroll → eased CSS variables for every layer (one write per frame, no React re-render).
    useEffect(() => {
        const el = section.current;
        if (!el || reduced) return;
        const apply = (p) => {
            progress.current = p;
            const head = easeOut(clamp01(p / 0.16));
            const open = easeInOut(clamp01((p - 0.12) / 0.48));
            const ring = easeInOut(clamp01((p - 0.16) / 0.66));
            const pass = easeInOut(clamp01((p - 0.45) / 0.5));
            el.style.setProperty("--head", head.toFixed(4));
            el.style.setProperty("--open", open.toFixed(4));
            el.style.setProperty("--ring", ring.toFixed(4));
            el.style.setProperty("--pass", pass.toFixed(4));
            const through = p > 0.55 ? "1" : "0";
            if (el.dataset.through !== through) el.dataset.through = through;
        };
        apply(0);
        let st, alive = true;
        Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
            if (!alive) return;
            gsap.registerPlugin(ScrollTrigger);
            st = ScrollTrigger.create({ trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6, onUpdate: (self) => apply(self.progress) });
        });
        return () => { alive = false; st?.kill(); };
    }, [reduced]);

    useEffect(() => {
        const el = section.current;
        if (!el || !("IntersectionObserver" in window)) return;
        const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    const onMove = (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        pointer.current = { x: ((e.clientX - r.left) / r.width) * 2 - 1, y: ((e.clientY - r.top) / r.height) * 2 - 1 };
    };

    // WebGL on tier 1 (phones, tablets: lighter materials, two lights) and tier 2 (desktop).
    // Tier 0 and reduced motion get the CSS doors.
    const show3D = tier >= 1 && load3D && !reduced;

    return (
        <section ref={section} className={`portal ${reduced ? "portal--static" : ""}`} data-tier={tier} data-ready={ready} data-boot={booting} data-key="#4285F4" aria-labelledby="hero-title" data-c="BracketPortal">
            <div className="portal__stage" onPointerMove={onMove}>
                {/* The hero's own page, with a growing hole in it: the next section is already underneath
                    and rises into the opening, so there is no blank screen between the two. */}
                <div className="portal__paper dotgrid" aria-hidden="true">
                    <div className="portal__lights"><i /><i /><i /><i /></div>
                </div>
                <div className="portal__ring" aria-hidden="true" />

                <div className="portal__floor" aria-hidden="true" />
                <div className="portal__poster" aria-hidden="true">
                    <div className="portal__door portal__door--l"><Chevron side="left" variant="glass" /></div>
                    <div className="portal__door portal__door--r"><Chevron side="right" variant="glass" /></div>
                </div>

                {show3D && (
                    <div className="portal__canvas" aria-hidden="true">
                        <Suspense fallback={null}>
                            <PortalScene tier={tier} progress={progress} pointer={pointer} active={visible}
                                onReady={() => setReady(true)} onFail={() => { setReady(false); setFailed(tier === 2 ? 1 : 0); }} />
                        </Suspense>
                    </div>
                )}

                <div className="portal__copy">
                    <p className="t-mono portal__kicker">{CHAPTER.name} · {CHAPTER.college}, {CHAPTER.city}</p>
                    <h1 id="hero-title" className="portal__title">
                        {WORDS.map(([w, c], i) => <span key={w} style={{ "--c": c, "--i": i }}>{w}</span>)}
                    </h1>
                    <p className="portal__lede t-body-l">The student developer community at {CHAPTER.collegeFull}.</p>
                    <div className="portal__ctas">
                        <Btn to="/teams">Explore the teams</Btn>
                        <Btn variant="secondary" href={CHAPTER.communityUrl}>Become a member</Btn>
                    </div>
                    <ul className="portal__proof t-mono" aria-label="The chapter in numbers">
                        <li><b>{PULSE.memberCount.toLocaleString("en-IN")}</b> members</li>
                        <li><b>{ALL_DOMAINS.length}</b> teams</li>
                        <li><b>Free</b> to join</li>
                    </ul>
                </div>

                <a className="portal__coords t-mono" href={CHAPTER.mapsUrl} target="_blank" rel="noreferrer">{CHAPTER.coords.label}</a>
                <button type="button" className="portal__hint t-mono" onClick={() => scrollToId("forces")}>scroll to open the brackets ↓</button>
            </div>
        </section>
    );
}
