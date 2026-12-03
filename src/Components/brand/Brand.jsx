import { useId } from "react";
import { Link } from "react-router-dom";

const C = { red: "#EA4335", blue: "#4285F4", green: "#34A853", yellow: "#FBBC04" };
const mix = (h, w, t) => {
    const p = (x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16));
    const a = p(h), b = p(w);
    return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, "0")).join("");
};

/** Flat bracket mark (placeholder geometry until the official GDG vector is supplied). */
export function Mark({ size = 28, className = "", title }) {
    return (
        <svg className={className} width={size * 1.75} height={size} viewBox="0 0 56 32" role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
            <g strokeWidth="7" strokeLinecap="round">
                <line x1="21" y1="4" x2="6" y2="16" stroke={C.red} />
                <line x1="6" y1="16" x2="21" y2="28" stroke={C.blue} />
                <line x1="35" y1="4" x2="50" y2="16" stroke={C.green} />
                <line x1="50" y1="16" x2="35" y2="28" stroke={C.yellow} />
            </g>
        </svg>
    );
}

/**
 * One chevron of the pair, drawn as a glass shell around a ceramic core.
 * side: "left" | "right". Used by the hero poster (tier 0) and decoratively elsewhere.
 */
export function Chevron({ side = "left", arm = 260, stroke = 62, variant = "glass", className = "", style }) {
    const uid = useId().replace(/:/g, "");
    const dx = arm * 0.8, dy = arm * 0.65, pad = stroke * 0.75;
    const W = dx + pad * 2, H = dy * 2 + pad * 2;
    const L = side === "left";
    const V = [L ? pad : W - pad, H / 2];
    const T = [L ? W - pad : pad, pad];
    const B = [L ? W - pad : pad, H - pad];
    const arms = L ? [[T, V, C.red], [V, B, C.blue]] : [[T, V, C.green], [V, B, C.yellow]];
    return (
        <svg className={className} style={style} viewBox={`0 0 ${W} ${H}`} width={W} height={H} aria-hidden="true">
            {variant === "glass" && (
                <defs>
                    {arms.map(([p, q, col], k) => {
                        const len = Math.hypot(q[0] - p[0], q[1] - p[1]);
                        const nx = -(q[1] - p[1]) / len, ny = (q[0] - p[0]) / len;
                        const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
                        return (
                            <linearGradient key={k} id={`g${uid}${k}`} gradientUnits="userSpaceOnUse"
                                x1={mx + (nx * stroke) / 2} y1={my + (ny * stroke) / 2} x2={mx - (nx * stroke) / 2} y2={my - (ny * stroke) / 2}>
                                <stop offset="0" stopColor={mix(col, "#ffffff", 0.4)} />
                                <stop offset=".55" stopColor={col} />
                                <stop offset="1" stopColor={mix(col, "#000000", 0.18)} />
                            </linearGradient>
                        );
                    })}
                </defs>
            )}
            {arms.map(([p, q, col], k) => {
                const len = Math.hypot(q[0] - p[0], q[1] - p[1]);
                const nx = -(q[1] - p[1]) / len, ny = (q[0] - p[0]) / len;
                const ln = (w, s, o, off = 0) => (
                    <line x1={p[0] + nx * off} y1={p[1] + ny * off} x2={q[0] + nx * off} y2={q[1] + ny * off}
                        stroke={s} strokeOpacity={o} strokeWidth={w} strokeLinecap="round" />
                );
                if (variant !== "glass") return <g key={k}>{ln(stroke, col, 1)}</g>;
                return (
                    <g key={k}>
                        {ln(stroke * 1.34 + 3, "#C9D2DF", 0.5)}
                        {ln(stroke * 1.34, "#ffffff", 0.6)}
                        {ln(stroke * 0.8, `url(#g${uid}${k})`, 1)}
                        {ln(stroke * 0.14, "#ffffff", 0.5, stroke * 0.2)}
                    </g>
                );
            })}
        </svg>
    );
}

/**
 * Button. Renders <Link>, <a> or <button> depending on props.
 * Only the primary action carries the brand brackets, so they keep their meaning;
 * links that leave the site get an arrow.
 */
export function Btn({ to, href, variant = "primary", size, children, className = "", brackets = variant === "primary", ...rest }) {
    const ext = !!href && /^https?:/.test(href);
    const cls = `btn ${variant !== "primary" ? `btn--${variant}` : ""} ${size ? `btn--${size}` : ""} ${className}`.trim();
    const inner = (
        <>
            {brackets && <span className="br" aria-hidden="true">&lt;</span>}
            <span>{children}</span>
            {brackets && <span className="br" aria-hidden="true">&gt;</span>}
            {ext && !brackets && <span className="btn__ext" aria-hidden="true">↗</span>}
            {ext && <span className="sr-only"> (opens in a new tab)</span>}
        </>
    );
    if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>;
    if (href) {
        return <a href={href} className={cls} {...(ext ? { target: "_blank", rel: "noreferrer" } : {})} {...rest}>{inner}</a>;
    }
    return <button type="button" className={cls} {...rest}>{inner}</button>;
}

export function SectionHead({ eyebrow, title, children, id }) {
    return (
        <header className="sec-head">
            <span className="eyebrow t-mono">{eyebrow}</span>
            <h2 className="t-h1 split" id={id}>{title}</h2>
            {children && <p className="t-body-l reveal">{children}</p>}
        </header>
    );
}

export function EmptyState({ title, children, action }) {
    return (
        <div className="empty card">
            <Mark size={22} />
            <div>
                <p className="t-h3" style={{ margin: 0 }}>{title}</p>
                {children && <p className="t-small" style={{ margin: "6px 0 0" }}>{children}</p>}
            </div>
            {action}
        </div>
    );
}
