import { useState } from "react";
import { HARMONIES, makePalette, textOn } from "@/lib/teamLogic";
import { Result } from "./shared";

const PRINCIPLES = [
    { id: "hierarchy", label: "Hierarchy", tip: "Make the most important thing the biggest. The title now leads, details follow." },
    { id: "spacing", label: "Spacing", tip: "Give elements room to breathe. Consistent gaps group related things together." },
    { id: "alignment", label: "Alignment", tip: "Line everything up on one edge. The eye reads a straight edge as order." },
    { id: "contrast", label: "Contrast", tip: "Text needs enough contrast to read. Low-contrast text is hard for everyone." },
];
const FONTS = [
    { id: "sans", label: "Instrument Sans", stack: "'Instrument Sans Variable', system-ui, sans-serif", kind: "sans" },
    { id: "serif", label: "Georgia", stack: "Georgia, 'Times New Roman', serif", kind: "serif" },
    { id: "mono", label: "JetBrains Mono", stack: "'JetBrains Mono', ui-monospace, monospace", kind: "mono" },
    { id: "slab", label: "Rockwell", stack: "Rockwell, 'Roboto Slab', 'Courier New', serif", kind: "slab" },
    { id: "system", label: "System UI", stack: "system-ui, -apple-system, 'Segoe UI', sans-serif", kind: "sans" },
];
function pairingVerdict(h, b) {
    if (h.id === b.id) return { tone: "ok", text: "One family for both: calm and consistent. Use size and weight for contrast." };
    if (h.kind === b.kind) return { tone: "warn", text: "Two similar fonts compete. Pick fonts that clearly differ, or use one family." };
    if (b.kind === "mono" || b.kind === "slab") return { tone: "warn", text: "Striking for a heading, tiring for long body text. Try a sans or serif for the body." };
    return { tone: "ok", text: "Good pairing: the heading and body feel different but work together." };
}

function Poster({ on, palette, heading, body }) {
    const bg = palette ? palette[4] : "#F3EFD9";
    const accent = palette ? palette[1] : "#E8B43A";
    const tx = on.contrast ? textOn(bg).color : "#B9B39A";
    return (
        // The poster starts with poor contrast on purpose (fixing it is the exercise), so assistive
        // tech gets one description of it instead of its deliberately hard-to-read text.
        <div role="img" aria-label={`Sample workshop poster, Build with Gemini, ${on.contrast ? "with readable contrast" : "with low-contrast text"}`} className={`poster ${Object.entries(on).filter(([, v]) => v).map(([k]) => "is-" + k).join(" ")}`}
            style={{ "--bg": bg, "--accent": accent, "--tx": tx, "--hf": heading?.stack, "--bf": body?.stack }}>
            <span className="poster__tag">Workshop · Free</span>
            <p className="poster__title">Build with Gemini</p>
            <p className="poster__meta">Sat 14 Feb · 3 PM · Shantai Auditorium</p>
            <p className="poster__body">Make your first AI app in an afternoon. Laptops required, no experience needed.</p>
            <span className="poster__cta" style={{ background: accent, color: textOn(accent).color }}>RSVP on GDG community</span>
        </div>
    );
}

export default function DesignStudio() {
    const [tab, setTab] = useState("fix");
    const [on, setOn] = useState({ hierarchy: false, spacing: false, alignment: false, contrast: false });
    const [base, setBase] = useState("#4285F4");
    const [harmony, setHarmony] = useState("analogous");
    const [applied, setApplied] = useState(null);
    const [head, setHead] = useState(FONTS[0]);
    const [body, setBody] = useState(FONTS[1]);
    const [last, setLast] = useState(null);
    const palette = makePalette(base, harmony);
    const fixed = Object.values(on).every(Boolean);
    const verdict = pairingVerdict(head, body);

    return (
        <div className="xp xp-design">
            <div className="xp-tabs" role="tablist" aria-label="Design studio">
                {[["fix", "1 · Fix the poster"], ["palette", "2 · Palette lab"], ["type", "3 · Type pairing"]].map(([id, l]) => (
                    <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>{l}</button>
                ))}
            </div>
            <div className="xp-design__grid">
                <div className="xp-design__canvas" aria-label="Poster preview">
                    <Poster on={tab === "fix" ? on : { hierarchy: true, spacing: true, alignment: true, contrast: true }}
                        palette={tab === "fix" ? applied : applied || palette} heading={tab === "type" ? head : null} body={tab === "type" ? body : null} />
                </div>
                <div className="xp-design__panel">
                    {tab === "fix" && (
                        <>
                            <p className="xp-label">Switch on each principle and watch the poster improve</p>
                            {PRINCIPLES.map((p) => (
                                <label key={p.id} className="xp-switch">
                                    <input type="checkbox" checked={on[p.id]} onChange={(e) => { setOn({ ...on, [p.id]: e.target.checked }); setLast(e.target.checked ? p : null); }} />
                                    <span>{p.label}</span>
                                </label>
                            ))}
                            {last && !fixed && <Result>{last.tip}</Result>}
                            {fixed && <Result tone="ok">Fixed. Hierarchy, spacing, alignment and contrast are the four checks designers run on every layout. Try the palette lab next.</Result>}
                        </>
                    )}
                    {tab === "palette" && (
                        <>
                            <p className="xp-label">Pick a base colour and a harmony rule</p>
                            <div className="xp-row">
                                <label className="xp-colour"><input type="color" value={base} onChange={(e) => setBase(e.target.value)} aria-label="Base colour" /><span className="t-mono">{base}</span></label>
                                {["#4285F4", "#EA4335", "#FBBC04", "#34A853"].map((c) => <button key={c} type="button" className="xp-dot" style={{ background: c }} aria-label={`Use ${c}`} onClick={() => setBase(c)} />)}
                            </div>
                            <div className="xp-row" role="radiogroup" aria-label="Harmony">
                                {HARMONIES.map((h) => <button key={h} type="button" className="chip" aria-pressed={harmony === h} onClick={() => setHarmony(h)}>{h}</button>)}
                            </div>
                            <ul className="xp-swatches">
                                {palette.map((c) => { const t = textOn(c); return (
                                    <li key={c} style={{ background: c, color: t.color }}><b className="t-mono">{c}</b><small>{t.grade} {t.ratio.toFixed(1)}:1</small></li>
                                ); })}
                            </ul>
                            <p className="t-small">The badge on each swatch is its text-contrast grade (AA is the minimum for body text).</p>
                            <button type="button" className="btn btn--sm" onClick={() => { setApplied(palette); setTab("fix"); setOn({ hierarchy: true, spacing: true, alignment: true, contrast: true }); }}>
                                <span className="br">&lt;</span>Apply to the poster<span className="br">&gt;</span>
                            </button>
                        </>
                    )}
                    {tab === "type" && (
                        <>
                            <p className="xp-label">Heading font</p>
                            <div className="xp-row">{FONTS.map((f) => <button key={f.id} type="button" className="chip" aria-pressed={head.id === f.id} onClick={() => setHead(f)} style={{ fontFamily: f.stack }}>{f.label}</button>)}</div>
                            <p className="xp-label">Body font</p>
                            <div className="xp-row">{FONTS.map((f) => <button key={f.id} type="button" className="chip" aria-pressed={body.id === f.id} onClick={() => setBody(f)} style={{ fontFamily: f.stack }}>{f.label}</button>)}</div>
                            <Result tone={verdict.tone}>{verdict.text}</Result>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
