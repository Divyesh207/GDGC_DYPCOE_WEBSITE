import { useState } from "react";
import { readability, writingTips } from "@/lib/teamLogic";
import { Result } from "./shared";

const PAIRS = [
    ["Attendees are requested to ensure the utilisation of personal computational devices during the session.", "Please bring your laptop."],
    ["The workshop will commence at 3 PM, prior to which registration formalities shall be completed.", "The workshop starts at 3 PM. Register before then."],
    ["Participation is open to students irrespective of their prior level of technical proficiency.", "Anyone can join, whatever your experience."],
    ["Certificates will be distributed subsequent to the completion of the feedback form.", "Fill in the feedback form to get your certificate."],
];
const band = (s) => (s >= 70 ? ["Easy to read", "ok"] : s >= 50 ? ["Fairly hard", "warn"] : ["Hard to read", "warn"]);

export default function ClearWriting() {
    const [choice, setChoice] = useState(PAIRS.map(() => 0));
    const [own, setOwn] = useState("");
    const text = PAIRS.map((p, i) => p[choice[i]]).join(" ");
    const score = readability(text);
    const [label, tone] = band(score);
    const all = choice.every((c) => c === 1);
    const ownScore = own.trim() ? readability(own) : null;

    return (
        <div className="xp xp-docs">
            <ol className="xp-docs__pairs">
                {PAIRS.map((p, i) => (
                    <li key={i}><div className="xp-docs__pair" role="radiogroup" aria-label={`Sentence ${i + 1}`}>
                        {p.map((s, k) => (
                            <button key={k} type="button" role="radio" aria-checked={choice[i] === k} onClick={() => setChoice(choice.map((c, j) => (j === i ? k : c)))}>{s}</button>
                        ))}
                    </div></li>
                ))}
            </ol>
            <div className="xp-docs__score">
                <div className="meter"><i style={{ width: `${score}%` }} data-tone={tone} /></div>
                <p><b className="t-mono">{score}/100</b> {label} <span className="t-small">(Flesch reading-ease score)</span></p>
            </div>
            <Result tone={all ? "ok" : "info"}>
                {all ? "Every sentence is now plain and direct. Same information, half the effort for the reader. That’s what the Documentation team does."
                    : "The score counts sentence length and syllables. Shorter sentences and everyday words score higher."}
            </Result>
            <label className="field">
                <span className="t-small">Try your own sentence</span>
                <textarea className="xp-input" rows={2} value={own} onChange={(e) => setOwn(e.target.value)} placeholder="Paste a sentence from an email or notice…" />
            </label>
            {ownScore !== null && (
                <p className="t-small"><b className="t-mono">{ownScore}/100</b> {band(ownScore)[0]}. {writingTips(own).join(" ") || "Nice and clear."}</p>
            )}
        </div>
    );
}
