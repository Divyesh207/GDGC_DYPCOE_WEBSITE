import { useState } from "react";
import { checkPlan, PLAN_STEPS } from "@/lib/teamLogic";
import { Result } from "./shared";

const START = ["promote", "speakers", "goal", "recap", "registration", "venue", "brief"];
const label = (id) => PLAN_STEPS.find((s) => s.id === id).label;

export default function EventPlanner() {
    const [order, setOrder] = useState(START);
    const [checked, setChecked] = useState(null);
    const move = (i, d) => {
        const j = i + d;
        if (j < 0 || j >= order.length) return;
        const next = [...order];
        [next[i], next[j]] = [next[j], next[i]];
        setOrder(next);
        setChecked(null);
    };
    const issues = checked ? checkPlan(order) : [];
    const bad = new Set(issues.map((x) => x.step));

    return (
        <div className="xp xp-plan">
            <ol className="xp-plan__list">
                {order.map((id, i) => (
                    <li key={id} data-bad={checked && bad.has(id)} data-good={checked && !issues.length}>
                        <span className="t-mono">{String(i + 1).padStart(2, "0")}</span>
                        <span className="xp-plan__label">{label(id)}</span>
                        <span className="xp-plan__btns">
                            <button type="button" aria-label={`Move “${label(id)}” up`} disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
                            <button type="button" aria-label={`Move “${label(id)}” down`} disabled={i === order.length - 1} onClick={() => move(i, 1)}>↓</button>
                        </span>
                    </li>
                ))}
            </ol>
            <div className="xp-row">
                <button type="button" className="btn btn--sm" onClick={() => setChecked(true)}><span className="br">&lt;</span>Check my plan<span className="br">&gt;</span></button>
                <button type="button" className="chip" onClick={() => { setOrder(START); setChecked(null); }}>Shuffle back</button>
            </div>
            {checked && (issues.length ? (
                <Result tone="warn"><b>{issues.length} {issues.length === 1 ? "problem" : "problems"}:</b> {issues.slice(0, 2).map((x) => x.msg).join(" ")}</Result>
            ) : (
                <Result tone="ok">That’s a plan that works. Every step has what it needs before it starts, which is exactly what the Management team checks before each event.</Result>
            ))}
        </div>
    );
}
