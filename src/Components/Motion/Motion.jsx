import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { ALL_DOMAINS, PULSE } from "@/data/site";
import { canHover, prefersReducedMotion } from "@/lib/tier";
import "./motion.css";

/** A four-colour line along the top of the page that fills as you read (pure CSS, scroll-driven). */
export function ScrollProgress() {
    return <div className="scroll-progress" aria-hidden="true" />;
}

/**
 * Buttons lean towards the pointer when it comes close, and spring back when it leaves.
 * One delegated listener for the whole site; only on mouse/trackpad devices.
 */
export function MagneticButtons() {
    useEffect(() => {
        if (!canHover() || prefersReducedMotion()) return;
        let el = null, raf = 0, x = 0, y = 0;
        const paint = () => { raf = 0; if (el) el.style.translate = `${x}px ${y}px`; };
        const move = (e) => {
            const btn = e.target.closest?.(".btn");
            if (btn !== el) { if (el) el.style.translate = ""; el = btn; }
            if (!el) return;
            const r = el.getBoundingClientRect();
            x = ((e.clientX - r.left) / r.width - 0.5) * 10;
            y = ((e.clientY - r.top) / r.height - 0.5) * 8;
            if (!raf) raf = requestAnimationFrame(paint);
        };
        const out = (e) => { if (el && !el.contains(e.relatedTarget)) { el.style.translate = ""; el = null; } };
        document.addEventListener("pointermove", move, { passive: true });
        document.addEventListener("pointerout", out, { passive: true });
        return () => { document.removeEventListener("pointermove", move); document.removeEventListener("pointerout", out); cancelAnimationFrame(raf); };
    }, []);
    return null;
}

/** A slow ticker of every team (real names and colours) between About and the team index. */
export function TeamTicker() {
    const items = [...ALL_DOMAINS.map((d) => ({ t: d.name, c: d.color })), { t: `${PULSE.memberCount.toLocaleString("en-IN")} members`, c: "var(--ink)" }];
    const row = (k) => (
        <span className="ticker__row" key={k}>
            {items.map((it) => <span key={it.t} className="ticker__item" style={{ "--c": it.c }}><i>&lt;</i>{it.t}<i>/&gt;</i></span>)}
        </span>
    );
    const ref = useRef(null);
    // Scroll speed drives the ticker: faster (and leaning) while you scroll, backwards when you scroll up.
    useEffect(() => {
        const box = ref.current, track = box?.firstElementChild;
        if (!track || prefersReducedMotion() || !track.getAnimations) return;
        let raf = 0, last = window.scrollY, rate = 1, dir = 1, on = false;
        const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) raf = requestAnimationFrame(tick); });
        const tick = () => {
            raf = 0;
            const y = window.scrollY, v = y - last; last = y;
            if (Math.abs(v) > 0.5) dir = v > 0 ? 1 : -1;
            const target = dir * (1 + Math.min(8, Math.abs(v) * 0.35));
            rate += (target - rate) * 0.12;
            const a = track.getAnimations()[0];
            if (a) a.playbackRate = rate;
            track.style.setProperty("--skew", `${Math.max(-10, Math.min(10, -v * 0.4)).toFixed(2)}deg`);
            if (on) raf = requestAnimationFrame(tick);
        };
        io.observe(box);
        return () => { io.disconnect(); cancelAnimationFrame(raf); };
    }, []);
    return (
        <div className="ticker" aria-hidden="true" ref={ref}>
            <div className="ticker__track">{row("a")}{row("b")}</div>
        </div>
    );
}

const rnd = (str) => str[Math.floor(Math.random() * str.length)];

/**
 * Section headings fill with ink from left to right (led by a thin Google-colour edge) the first
 * time they come into view. Only classes change; the heading text is never touched.
 */
export function HeadingReveal() {
    const { pathname } = useLocation();
    useEffect(() => {
        if (prefersReducedMotion() || !("IntersectionObserver" in window)) return;
        // Headings with the .split reveal start fully clipped, which Chrome reports as "not
        // intersecting", so each heading is watched through its parent.
        const seen = new WeakSet(), owner = new Map();
        const io = new IntersectionObserver((entries) => entries.forEach((e) => {
            const h = owner.get(e.target);
            if (!e.isIntersecting || !h || seen.has(h)) return;
            seen.add(h); io.unobserve(e.target); owner.delete(e.target); h.classList.add("hx-in");
        }), { rootMargin: "0px 0px -15% 0px" });
        const scan = () => document.querySelectorAll("main h2.t-h1, main .teampage h2.t-h2").forEach((h) => {
            if (seen.has(h) || !h.parentElement || owner.has(h.parentElement)) return;
            h.classList.add("hx");
            owner.set(h.parentElement, h); io.observe(h.parentElement);
        });
        scan();
        const t = setTimeout(scan, 1200);
        return () => { io.disconnect(); owner.clear(); clearTimeout(t); };
    }, [pathname]);
    return null;
}

const TILT = ".lead, .tix__preview, [data-tilt]";
/** Cards lean towards the pointer in 3D with a light that follows it (one delegated listener). */
export function TiltCards() {
    useEffect(() => {
        if (!canHover() || prefersReducedMotion()) return;
        let el = null, raf = 0, px = 0.5, py = 0.5;
        const reset = () => { if (el) { el.classList.remove("is-tilting"); el.style.removeProperty("--tx"); el.style.removeProperty("--ty"); } };
        const paint = () => {
            raf = 0;
            if (!el) return;
            const big = el.offsetWidth > 420 ? 0.4 : 1;
            el.style.setProperty("--tx", `${((px - 0.5) * 10 * big).toFixed(2)}deg`);
            el.style.setProperty("--ty", `${((0.5 - py) * 10 * big).toFixed(2)}deg`);
            el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
            el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
        };
        const move = (e) => {
            const card = e.target.closest?.(TILT);
            if (card !== el) { reset(); el = card; if (el) el.classList.add("is-tilting"); }
            if (!el) return;
            const r = el.getBoundingClientRect();
            px = (e.clientX - r.left) / r.width; py = (e.clientY - r.top) / r.height;
            if (!raf) raf = requestAnimationFrame(paint);
        };
        const out = (e) => { if (el && !el.contains(e.relatedTarget)) { reset(); el = null; } };
        document.addEventListener("pointermove", move, { passive: true });
        document.addEventListener("pointerout", out, { passive: true });
        return () => { document.removeEventListener("pointermove", move); document.removeEventListener("pointerout", out); cancelAnimationFrame(raf); reset(); };
    }, []);
    return null;
}

const COLORS = ["#4285F4", "#34A853", "#FBBC04", "#EA4335"];
/** Clicking empty page space throws a small burst of coloured brackets. */
export function ClickBurst() {
    useEffect(() => {
        if (prefersReducedMotion()) return;
        const skip = "a, button, input, textarea, select, label, summary, canvas, [role='button'], [role='radio'], [contenteditable], .lanyard, .wheel, .journey";
        const down = (e) => {
            if (e.button !== 0 || e.target.closest?.(skip) || window.getSelection?.().toString()) return;
            const n = 8;
            for (let i = 0; i < n; i++) {
                const s = document.createElement("span");
                s.className = "burst";
                s.textContent = rnd("<>{}/");
                s.style.color = COLORS[i % 4];
                s.style.left = `${e.clientX}px`; s.style.top = `${e.clientY}px`;
                document.body.appendChild(s);
                const a = (i / n) * Math.PI * 2 + Math.random() * 0.5, d = 40 + Math.random() * 50;
                s.animate([
                    { transform: "translate(-50%,-50%) scale(.4) rotate(0deg)", opacity: 1 },
                    { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d}px)) scale(1) rotate(${(Math.random() - 0.5) * 240}deg)`, opacity: 0 },
                ], { duration: 650 + Math.random() * 200, easing: "cubic-bezier(.2,.8,.3,1)" }).onfinish = () => s.remove();
            }
        };
        document.addEventListener("pointerdown", down, { passive: true });
        return () => document.removeEventListener("pointerdown", down);
    }, []);
    return null;
}

/**
 * A field of drifting code glyphs in Google colours that link up when they are close and
 * scatter away from the pointer. Pauses off screen; a single still frame with reduced motion.
 */
export function CodeField({ className = "" }) {
    const ref = useRef(null);
    useEffect(() => {
        const cv = ref.current;
        if (!cv) return;
        const g = cv.getContext("2d");
        const still = prefersReducedMotion();
        let W = 0, H = 0, dpr = 1, pts = [], raf = 0, on = false;
        const mouse = { x: -9999, y: -9999 };
        const ink = () => getComputedStyle(cv).color;
        const size = () => {
            const r = cv.getBoundingClientRect();
            dpr = Math.min(2, window.devicePixelRatio || 1);
            W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr;
            const count = Math.round(Math.min(70, (W * H) / 16000));
            pts = Array.from({ length: count }, (_, i) => ({
                x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
                ch: rnd("<>{}/;"), c: COLORS[i % 4], s: 12 + Math.random() * 10, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.01,
            }));
        };
        const draw = () => {
            g.setTransform(dpr, 0, 0, dpr, 0, 0);
            g.clearRect(0, 0, W, H);
            const line = ink();
            for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
                const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
                if (d < 120) { g.globalAlpha = (1 - d / 120) * 0.18; g.strokeStyle = line; g.lineWidth = 1; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); }
            }
            g.textAlign = "center"; g.textBaseline = "middle";
            pts.forEach((p) => {
                const near = Math.max(0, 1 - Math.hypot(p.x - mouse.x, p.y - mouse.y) / 140);
                g.globalAlpha = 0.45 + near * 0.55;
                g.fillStyle = p.c; g.font = `600 ${p.s * (1 + near * 0.6)}px "JetBrains Mono", monospace`;
                g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillText(p.ch, 0, 0); g.restore();
            });
            g.globalAlpha = 1;
        };
        const step = () => {
            raf = 0;
            pts.forEach((p) => {
                const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
                if (d < 140 && d > 0.1) { const f = (1 - d / 140) * 1.6; p.vx += (dx / d) * f; p.vy += (dy / d) * f; }
                p.vx *= 0.94; p.vy *= 0.94;
                p.vx += (Math.random() - 0.5) * 0.04; p.vy += (Math.random() - 0.5) * 0.04;
                p.x += p.vx + Math.sign(p.vx) * 0.15; p.y += p.vy + Math.sign(p.vy) * 0.15; p.r += p.vr;
                if (p.x < -20) p.x = W + 20; if (p.x > W + 20) p.x = -20;
                if (p.y < -20) p.y = H + 20; if (p.y > H + 20) p.y = -20;
            });
            draw();
            if (on) raf = requestAnimationFrame(step);
        };
        size(); draw();
        const host = cv.parentElement;
        const move = (e) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
        const leave = () => { mouse.x = mouse.y = -9999; };
        const ro = new ResizeObserver(() => { size(); draw(); });
        ro.observe(cv);
        const io = new IntersectionObserver(([e]) => { on = e.isIntersecting && !still; if (on && !raf) raf = requestAnimationFrame(step); });
        io.observe(cv);
        host.addEventListener("pointermove", move, { passive: true });
        host.addEventListener("pointerleave", leave);
        return () => { ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf); host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave); };
    }, []);
    return <canvas ref={ref} className={`codefield ${className}`} aria-hidden="true" />;
}
