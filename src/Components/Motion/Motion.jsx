import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { canHover, prefersReducedMotion } from "@/lib/tier";
import "./motion.css";

/** A four-colour line along the top of the page that fills as you read (pure CSS, scroll-driven). */
export function ScrollProgress() {
    return <div className="scroll-progress" aria-hidden="true" />;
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

const COLORS = ["#4285F4", "#34A853", "#FBBC04", "#EA4335"];

/**
 * A field of drifting code glyphs in Google colours that link up when they are close and
 * scatter away from the pointer. Pauses off screen. Touch devices and reduced motion get a
 * single still frame: the drift is a pointer toy, and not worth the CPU on a phone.
 */
export function CodeField({ className = "" }) {
    const ref = useRef(null);
    useEffect(() => {
        const cv = ref.current;
        if (!cv) return;
        const g = cv.getContext("2d");
        const still = prefersReducedMotion() || !canHover();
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
        // Nothing is drawn until the canvas is near the screen: the first frame is the expensive one.
        let drawn = false;
        const paint = () => { size(); draw(); drawn = true; };
        const host = cv.parentElement;
        const move = (e) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
        const leave = () => { mouse.x = mouse.y = -9999; };
        const ro = new ResizeObserver(() => { if (drawn) paint(); });
        ro.observe(cv);
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting && !drawn) paint();
            on = e.isIntersecting && !still;
            if (on && !raf) raf = requestAnimationFrame(step);
        }, { rootMargin: "200px" });
        io.observe(cv);
        host.addEventListener("pointermove", move, { passive: true });
        host.addEventListener("pointerleave", leave);
        return () => { ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf); host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave); };
    }, []);
    return <canvas ref={ref} className={`codefield ${className}`} aria-hidden="true" />;
}
