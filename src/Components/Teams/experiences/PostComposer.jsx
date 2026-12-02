import { useState } from "react";
import { Mark } from "@/Components/brand/Brand";
import { PLATFORMS, prChecklist } from "@/lib/teamLogic";
import { Checklist } from "./shared";

const TEMPLATE = "Build your first AI app this Saturday! 🚀\nJoin our hands-on Gemini workshop at 3 PM in Shantai Auditorium. No experience needed.\nRSVP on our GDG community page. #GDGC #BuildWithAI";

export default function PostComposer() {
    const [platform, setPlatform] = useState("instagram");
    const [text, setText] = useState("");
    const checks = prChecklist(text, platform);
    const limit = PLATFORMS[platform].limit;
    const parts = text.split(/(#\w+)/g);

    return (
        <div className="xp xp-pr">
            <div className="xp-pr__write">
                <div className="xp-row">
                    {Object.entries(PLATFORMS).map(([id, p]) => <button key={id} type="button" className="chip" aria-pressed={platform === id} onClick={() => setPlatform(id)}>{p.label}</button>)}
                    <button type="button" className="chip" onClick={() => setText(TEMPLATE)}>Start from an example</button>
                </div>
                <textarea className="xp-input" rows={6} value={text} onChange={(e) => setText(e.target.value)}
                    placeholder="Announce an event: what, when, where and how to join…" aria-label="Announcement text" />
                <p className="t-mono xp-pr__count" data-over={text.length > limit}>{text.length}/{limit}</p>
                <Checklist items={checks} done={checks.every((c) => c.ok)} title="Checklist"
                    doneText="Ready to post. A clear hook, the essentials and a call to action: the PR team’s formula." />
            </div>
            <div className="xp-pr__preview" aria-label="Post preview">
                <div className="post">
                    <div className="post__head"><span className="post__avatar"><Mark size={14} /></span><b>gdgc.dypcoe</b><small>· preview</small></div>
                    <div className="post__img"><Mark size={46} /></div>
                    <p className="post__text">
                        {text ? parts.map((p, i) => (p.startsWith("#") ? <span key={i} className="post__tag">{p}</span> : p)) : <span className="t-small">Your post appears here.</span>}
                    </p>
                </div>
            </div>
        </div>
    );
}
