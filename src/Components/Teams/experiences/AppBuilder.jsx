import { useState } from "react";
import { textOn } from "@/lib/teamLogic";

const ITEMS = [["Study Jam", "Kotlin basics"], ["Hackathon", "Team formation"], ["Workshop", "Jetpack Compose"], ["Talk", "Publishing apps"]];
const ACCENTS = ["#4285F4", "#34A853", "#EA4335", "#FBBC04"];

/** A Material-style app screen that reacts to the choices a mobile developer makes. */
export default function AppBuilder() {
    const [layout, setLayout] = useState("list");
    const [accent, setAccent] = useState(ACCENTS[1]);
    const [dark, setDark] = useState(false);
    const [nav, setNav] = useState(true);
    const [fab, setFab] = useState(true);
    const [landscape, setLandscape] = useState(false);
    const on = textOn(accent).color;

    return (
        <div className="xp xp-android">
            <div className="xp-android__controls">
                <p className="xp-label">Layout</p>
                <div className="xp-row">{["list", "grid", "cards"].map((l) => <button key={l} type="button" className="chip" aria-pressed={layout === l} onClick={() => setLayout(l)}>{l}</button>)}</div>
                <p className="xp-label">Accent colour</p>
                <div className="xp-row">{ACCENTS.map((c) => <button key={c} type="button" className="xp-dot" style={{ background: c }} aria-pressed={accent === c} aria-label={`Accent ${c}`} onClick={() => setAccent(c)} />)}</div>
                <p className="xp-label">Components</p>
                <div className="xp-row">
                    <label className="xp-switch"><input type="checkbox" checked={dark} onChange={(e) => setDark(e.target.checked)} /><span>Dark theme</span></label>
                    <label className="xp-switch"><input type="checkbox" checked={nav} onChange={(e) => setNav(e.target.checked)} /><span>Bottom navigation</span></label>
                    <label className="xp-switch"><input type="checkbox" checked={fab} onChange={(e) => setFab(e.target.checked)} /><span>Action button</span></label>
                    <label className="xp-switch"><input type="checkbox" checked={landscape} onChange={(e) => setLandscape(e.target.checked)} /><span>Rotate phone</span></label>
                </div>
                <p className="t-small">This is how Android developers think: layouts adapt to the screen, colours come from a theme, and components follow Material Design.</p>
            </div>
            <div className={`phone ${landscape ? "phone--land" : ""} ${dark ? "phone--dark" : ""}`} style={{ "--a": accent, "--on": on }}>
                <div className="phone__screen">
                    <div className="phone__bar"><b>Campus Events</b><span>⋮</span></div>
                    <div className={`phone__list phone__list--${layout}`}>
                        {ITEMS.map(([t, s]) => (
                            <div key={t} className="phone__item"><i /><div><b>{t}</b><small>{s}</small></div></div>
                        ))}
                    </div>
                    {fab && <span className="phone__fab" aria-hidden="true">+</span>}
                    {nav && <div className="phone__nav"><span data-on="true">Home</span><span>Events</span><span>Profile</span></div>}
                </div>
            </div>
        </div>
    );
}
