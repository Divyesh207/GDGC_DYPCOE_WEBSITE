import { useMemo, useState } from "react";
import { webChecks, WEB_START_BG } from "@/lib/teamLogic";
import { Checklist } from "./shared";

const HTML = `<div class="card">
  <p class="tag">Workshop</p>
  <h2>Intro to React</h2>
  <p>Build your first component in 90 minutes.</p>
  <button class="btn">Register</button>
</div>`;
const CSS = `body { font-family: system-ui; background: #f1f2f4; display: grid; place-items: center; min-height: 100vh; margin: 0; }
.card { background: white; padding: 24px; border-radius: 8px; max-width: 320px; box-shadow: 0 8px 24px rgba(0,0,0,.08); }
.tag { color: #1a73e8; font-size: 12px; text-transform: uppercase; margin: 0; }
h2 { margin: 6px 0; }
.btn { background: ${WEB_START_BG}; color: white; border: 0; padding: 10px 18px; border-radius: 999px; font-size: 15px; }`;
const WIDTHS = [["Phone", 360], ["Tablet", 600], ["Desktop", null]];

/** Live HTML/CSS playground. The preview is a sandboxed iframe with scripts disabled. */
export default function WebPlayground() {
    const [html, setHtml] = useState(HTML);
    const [css, setCss] = useState(CSS);
    const [tab, setTab] = useState("css");
    const [width, setWidth] = useState(null);
    const doc = useMemo(() => `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>${css.replace(/<\/style/gi, "")}</style></head><body>${html}</body></html>`, [html, css]);
    const checks = webChecks(html, css);
    const done = checks.every((c) => c.ok);

    return (
        <div className="xp xp-web">
            <div className="xp-web__editor">
                <div className="xp-tabs">
                    <div role="tablist" aria-label="Code" className="xp-tabs__list">
                        {["html", "css"].map((t) => (
                            <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)}>{t.toUpperCase()}</button>
                        ))}
                    </div>
                    <button type="button" className="xp-tabs__reset" onClick={() => { setHtml(HTML); setCss(CSS); }}>Reset</button>
                </div>
                <textarea className="xp-code" spellCheck="false" aria-label={`${tab.toUpperCase()} editor`}
                    value={tab === "html" ? html : css} onChange={(e) => (tab === "html" ? setHtml : setCss)(e.target.value)} />
            </div>
            <div className="xp-web__preview">
                <div className="xp-tabs" role="group" aria-label="Preview width">
                    {WIDTHS.map(([l, w]) => <button key={l} type="button" aria-pressed={width === w} onClick={() => setWidth(w)}>{l}</button>)}
                </div>
                <div className="xp-web__frame">
                    <iframe title="Live preview" sandbox="" srcDoc={doc} style={{ width: width ? `${width}px` : "100%" }} />
                </div>
            </div>
            <Checklist items={checks} done={done} doneText="All three done. That’s the core loop of web development: change, preview, ship." />
        </div>
    );
}
