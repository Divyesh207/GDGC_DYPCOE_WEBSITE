import { useState } from "react";
import { binarySearchPath } from "@/lib/teamLogic";
import { Result } from "./shared";

const rnd = () => 1 + Math.floor(Math.random() * 100);

export default function BinarySearch() {
    const [secret, setSecret] = useState(rnd);
    const [guess, setGuess] = useState("");
    const [log, setLog] = useState([]);
    const [range, setRange] = useState([1, 100]);
    const won = log.length > 0 && log[log.length - 1].n === secret;
    const path = binarySearchPath(secret);

    const submit = (e) => {
        e.preventDefault();
        const n = Number(guess);
        if (!Number.isInteger(n) || n < 1 || n > 100 || won) return;
        const hint = n === secret ? "correct" : n < secret ? "higher" : "lower";
        setLog((l) => [...l, { n, hint }]);
        if (hint === "higher") setRange(([lo, hi]) => [Math.max(lo, n + 1), hi]);
        if (hint === "lower") setRange(([lo, hi]) => [lo, Math.min(hi, n - 1)]);
        setGuess("");
    };
    const reset = () => { setSecret(rnd()); setLog([]); setRange([1, 100]); setGuess(""); };
    const mid = Math.floor((range[0] + range[1]) / 2);

    return (
        <div className="xp xp-dsa">
            <div className="xp-dsa__line" aria-hidden="true">
                <span style={{ left: `${range[0] - 1}%`, width: `${range[1] - range[0] + 1}%` }} />
                {log.map((g, i) => <i key={i} style={{ left: `${g.n - 0.5}%` }} data-hint={g.hint} />)}
            </div>
            <p className="t-mono xp-dsa__range">The number is between {range[0]} and {range[1]}</p>
            {!won ? (
                <form className="xp-row" onSubmit={submit}>
                    <input className="xp-input" inputMode="numeric" value={guess} onChange={(e) => setGuess(e.target.value.replace(/\D/g, "").slice(0, 3))} placeholder="1–100" aria-label="Your guess" />
                    <button type="submit" className="btn btn--sm"><span className="br">&lt;</span>Guess<span className="br">&gt;</span></button>
                    <button type="button" className="chip" onClick={() => setGuess(String(mid))}>Hint: try the middle ({mid})</button>
                </form>
            ) : null}
            <ol className="xp-dsa__log">
                {log.map((g, i) => <li key={i} data-hint={g.hint}><b>{g.n}</b> {g.hint === "correct" ? "✓ correct" : g.hint === "higher" ? "→ go higher" : "← go lower"}</li>)}
            </ol>
            {won && (
                <>
                    <Result tone="ok">
                        Found it in {log.length} {log.length === 1 ? "guess" : "guesses"}. Binary search always halves the range, so it never needs more than 7 guesses for 1–100.
                        Its path to {secret}: <span className="t-mono">{path.join(" → ")}</span>
                    </Result>
                    <button type="button" className="btn btn--sm btn--secondary" onClick={reset}>Play again</button>
                </>
            )}
        </div>
    );
}
