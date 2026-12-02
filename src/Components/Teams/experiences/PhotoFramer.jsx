import { useRef, useState } from "react";
import { Result } from "./shared";

const IMG = "/img/team-2-800.webp";
const IMG_ASPECT = 16 / 9;
const FORMATS = [["Square post", 1], ["Portrait post", 4 / 5], ["Story", 9 / 16], ["Wide", 16 / 9]];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/** Compose a shot from a real chapter photo: crop with the rule-of-thirds grid, then grade it. */
export default function PhotoFramer() {
    const [fmt, setFmt] = useState(FORMATS[0]);
    const [size, setSize] = useState(0.8);
    const [pos, setPos] = useState({ x: 0.2, y: 0.1 });
    const [light, setLight] = useState({ brightness: 100, contrast: 100, saturate: 100, warmth: 0 });
    const [caption, setCaption] = useState("");
    const drag = useRef(null);

    let fh = size, fw = (fh * fmt[1]) / IMG_ASPECT;
    if (fw > 1) { fw = 1; fh = (fw * IMG_ASPECT) / fmt[1]; }
    const x = clamp(pos.x, 0, 1 - fw), y = clamp(pos.y, 0, 1 - fh);
    const filter = `brightness(${light.brightness}%) contrast(${light.contrast}%) saturate(${light.saturate}%) sepia(${light.warmth}%)`;

    const down = (e) => { drag.current = { sx: e.clientX, sy: e.clientY, x, y, w: e.currentTarget.parentElement.clientWidth, h: e.currentTarget.parentElement.clientHeight }; e.currentTarget.setPointerCapture?.(e.pointerId); };
    const move = (e) => {
        const d = drag.current; if (!d) return;
        setPos({ x: clamp(d.x + (e.clientX - d.sx) / d.w, 0, 1 - fw), y: clamp(d.y + (e.clientY - d.sy) / d.h, 0, 1 - fh) });
    };
    const key = (e) => {
        const step = 0.02, m = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
        if (m) { e.preventDefault(); setPos({ x: clamp(x + m[0], 0, 1 - fw), y: clamp(y + m[1], 0, 1 - fh) }); }
    };
    const bgSize = `${100 / fw}% ${100 / fh}%`;
    const bgPos = `${fw < 1 ? (x / (1 - fw)) * 100 : 0}% ${fh < 1 ? (y / (1 - fh)) * 100 : 0}%`;

    return (
        <div className="xp xp-media">
            <div className="xp-media__stage">
                <img src={IMG} alt="Chapter members at an event (photo to frame)" style={{ filter }} draggable="false" />
                <div className="xp-media__frame" role="slider" tabIndex={0} aria-label="Crop frame: drag or use arrow keys"
                    aria-valuetext={`x ${Math.round(x * 100)}%, y ${Math.round(y * 100)}%`}
                    style={{ left: `${x * 100}%`, top: `${y * 100}%`, width: `${fw * 100}%`, height: `${fh * 100}%` }}
                    onPointerDown={down} onPointerMove={move} onPointerUp={() => (drag.current = null)} onKeyDown={key}>
                    <i /><i /><i /><i />
                </div>
            </div>
            <div className="xp-media__side">
                <div className="xp-row">{FORMATS.map((f) => <button key={f[0]} type="button" className="chip" aria-pressed={fmt[0] === f[0]} onClick={() => setFmt(f)}>{f[0]}</button>)}</div>
                <label className="xp-slider"><span className="t-small">Zoom</span><input type="range" min="0.35" max="1" step="0.01" value={size} onChange={(e) => setSize(+e.target.value)} /></label>
                {[["brightness", 60, 140], ["contrast", 60, 150], ["saturate", 0, 180], ["warmth", 0, 60]].map(([k, min, max]) => (
                    <label key={k} className="xp-slider"><span className="t-small">{k[0].toUpperCase() + k.slice(1)}</span>
                        <input type="range" min={min} max={max} value={light[k]} onChange={(e) => setLight({ ...light, [k]: +e.target.value })} /></label>
                ))}
                <input className="xp-input" value={caption} maxLength={60} onChange={(e) => setCaption(e.target.value)} placeholder="Add a caption…" aria-label="Caption" />
                <div className="xp-media__out" style={{ aspectRatio: String(fmt[1]), backgroundImage: `url(${IMG})`, backgroundSize: bgSize, backgroundPosition: bgPos, filter }}>
                    {caption && <span>{caption}</span>}
                </div>
                <Result>Tip: put faces where the grid lines cross (the rule of thirds). It feels more natural than dead centre.</Result>
            </div>
        </div>
    );
}
