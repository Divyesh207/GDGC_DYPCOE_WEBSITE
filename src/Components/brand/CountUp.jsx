import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/tier";

/** Counts up once when it scrolls into view. Renders the final value for no-JS / reduced motion. */
export default function CountUp({ value, duration = 1100 }) {
    const ref = useRef(null);
    const [n, setN] = useState(value);
    useEffect(() => {
        const el = ref.current;
        if (!el || prefersReducedMotion() || !("IntersectionObserver" in window)) return;
        let raf = 0, started = false;
        const io = new IntersectionObserver(([e]) => {
            if (!e.isIntersecting || started) return;
            started = true; io.disconnect();
            const t0 = performance.now();
            const tick = (t) => {
                const k = Math.min(1, (t - t0) / duration);
                setN(Math.round(value * (1 - (1 - k) ** 3)));
                if (k < 1) raf = requestAnimationFrame(tick);
            };
            setN(0);
            raf = requestAnimationFrame(tick);
        }, { rootMargin: "0px 0px -10% 0px" });
        io.observe(el);
        return () => { io.disconnect(); cancelAnimationFrame(raf); };
    }, [value, duration]);
    return <span ref={ref}>{n.toLocaleString("en-IN")}</span>;
}
