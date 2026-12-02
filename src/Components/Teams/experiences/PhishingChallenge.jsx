import { useState } from "react";
import { PHISHING_CASES } from "@/data/phishing";
import { passwordStrength } from "@/lib/teamLogic";
import { Result } from "./shared";

function highlight(text, flags) {
    if (!flags?.length) return text;
    const re = new RegExp(`(${flags.map((f) => f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
    return text.split(re).map((part, i) => (flags.some((f) => f.toLowerCase() === part.toLowerCase()) ? <mark key={i}>{part}</mark> : part));
}

function Quiz() {
    const [i, setI] = useState(0);
    const [answer, setAnswer] = useState(null);
    const [score, setScore] = useState(0);
    const done = i >= PHISHING_CASES.length;
    const c = PHISHING_CASES[i];

    if (done) {
        const pct = score / PHISHING_CASES.length;
        return (
            <div className="phish__end">
                <p className="xp-big">{score}/{PHISHING_CASES.length}</p>
                <Result tone={pct >= 0.8 ? "ok" : "warn"}>
                    {pct >= 0.8 ? "Sharp eyes. You’d catch most real phishing attempts." : "Good start. Scammers rely on urgency and lookalike links; slow down and check the sender."}
                </Result>
                <ul className="phish__rules">
                    <li>Check the real domain: it’s the part right before the first “/”.</li>
                    <li>Be suspicious of deadlines, threats and prizes.</li>
                    <li>Never share passwords, OTPs or gift-card codes.</li>
                    <li>When unsure, contact the person or service another way.</li>
                </ul>
                <button type="button" className="btn btn--sm btn--secondary" onClick={() => { setI(0); setScore(0); setAnswer(null); }}>Play again</button>
            </div>
        );
    }

    const pick = (isPhish) => {
        if (answer) return;
        const right = isPhish === c.phishing;
        setAnswer({ right, isPhish });
        if (right) setScore((s) => s + 1);
    };
    return (
        <div className="phish">
            <div className="phish__progress" aria-label={`Message ${i + 1} of ${PHISHING_CASES.length}`}>
                {PHISHING_CASES.map((x, k) => <i key={x.id} data-state={k < i ? "done" : k === i ? "now" : ""} />)}
                <span className="t-mono">score {score}</span>
            </div>
            <article className="phish__msg">
                <p className="t-mono phish__kind">{c.kind} · practice example</p>
                <p className="phish__from"><b>From:</b> {answer ? highlight(c.from, c.flags) : c.from}</p>
                {c.subject && <p className="phish__subject">{answer ? highlight(c.subject, c.flags) : c.subject}</p>}
                <p>{answer ? highlight(c.body, c.flags) : c.body}</p>
                {c.link && <p className="phish__link t-mono">🔗 {answer ? highlight(c.link, c.flags) : c.link}</p>}
            </article>
            {!answer ? (
                <div className="xp-row">
                    <button type="button" className="btn btn--sm phish__safe" onClick={() => pick(false)}>Looks safe</button>
                    <button type="button" className="btn btn--sm phish__bad" onClick={() => pick(true)}>It’s phishing</button>
                </div>
            ) : (
                <>
                    <Result tone={answer.right ? "ok" : "warn"}>
                        <b>{answer.right ? "Correct." : "Not quite."}</b> {c.phishing ? "This is phishing. " : "This one is safe. "}{c.why}
                    </Result>
                    <button type="button" className="btn btn--sm" onClick={() => { setI(i + 1); setAnswer(null); }}>
                        <span className="br">&lt;</span>{i + 1 < PHISHING_CASES.length ? "Next message" : "See my score"}<span className="br">&gt;</span>
                    </button>
                </>
            )}
        </div>
    );
}

function Password() {
    const [pw, setPw] = useState("");
    const [show, setShow] = useState(false);
    const r = passwordStrength(pw);
    return (
        <div className="pw">
            <label className="field">
                <span className="t-small">Type any password to test it (it never leaves this page and isn’t stored)</span>
                <div className="xp-row" style={{ flexWrap: "nowrap" }}>
                    <input type={show ? "text" : "password"} value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="off" placeholder="e.g. river lamp orbit cactus" style={{ flex: 1 }} />
                    <button type="button" className="chip" onClick={() => setShow((s) => !s)} aria-pressed={show}>{show ? "Hide" : "Show"}</button>
                </div>
            </label>
            <div className="pw__meter" data-score={r.score} aria-hidden="true"><i /><i /><i /><i /><i /></div>
            <p className="pw__label"><b>{r.label}</b> <span className="t-mono">≈ {r.bits} bits of guessing work</span></p>
            {r.tips.length > 0 && <ul className="pw__tips">{r.tips.map((t) => <li key={t}>{t}</li>)}</ul>}
        </div>
    );
}

export default function PhishingChallenge() {
    const [tab, setTab] = useState("phish");
    return (
        <div className="xp xp-cyber">
            <div className="xp-tabs" role="tablist" aria-label="Security activities">
                <button type="button" role="tab" aria-selected={tab === "phish"} onClick={() => setTab("phish")}>Spot the phish</button>
                <button type="button" role="tab" aria-selected={tab === "pw"} onClick={() => setTab("pw")}>Password tester</button>
            </div>
            {tab === "phish" ? <Quiz /> : <Password />}
        </div>
    );
}
