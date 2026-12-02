import { useState } from "react";
import { autoServers, cloudSim, SERVER_CAPACITY } from "@/lib/teamLogic";
import { Result } from "./shared";

const GOAL = 9000;

export default function ScaleSim() {
    const [traffic, setTraffic] = useState(1200);
    const [manual, setManual] = useState(1);
    const [auto, setAuto] = useState(false);
    const servers = auto ? autoServers(traffic) : manual;
    const s = cloudSim(traffic, servers);
    const won = traffic >= GOAL && (s.status === "healthy" || s.status === "busy");
    const perServer = Math.min(1.4, s.load);

    return (
        <div className="xp xp-cloud">
            <label className="xp-slider">
                <span className="t-small">Visitors per minute: <b className="t-mono">{traffic.toLocaleString("en-IN")}</b></span>
                <input type="range" min="0" max="12000" step="100" value={traffic} onChange={(e) => setTraffic(+e.target.value)} />
            </label>
            <div className="xp-row">
                <button type="button" className="chip" disabled={auto || manual <= 1} onClick={() => setManual((m) => m - 1)}>− Server</button>
                <span className="t-mono">{servers} server{servers > 1 ? "s" : ""}</span>
                <button type="button" className="chip" disabled={auto || manual >= 10} onClick={() => setManual((m) => m + 1)}>+ Server</button>
                <label className="xp-switch"><input type="checkbox" checked={auto} onChange={(e) => setAuto(e.target.checked)} /><span>Autoscaling</span></label>
            </div>
            <div className="xp-cloud__racks" aria-label={`${servers} servers, ${Math.round(s.load * 100)}% load`}>
                {Array.from({ length: servers }, (_, i) => (
                    <div key={i} className="rack" data-status={s.status}>
                        <span className="rack__fill" style={{ height: `${Math.min(100, perServer * 100)}%` }} />
                        <span className="t-mono">S{i + 1}</span>
                    </div>
                ))}
            </div>
            <dl className="xp-stats">
                <div><dt>Response time</dt><dd data-status={s.status}>{s.status === "down" ? "timing out" : `${s.latency} ms`}</dd></div>
                <div><dt>Status</dt><dd data-status={s.status}>{s.status}</dd></div>
                <div><dt>Cost</dt><dd>{s.cost} credits/hr</dd></div>
                <div><dt>Capacity</dt><dd>{s.capacity.toLocaleString("en-IN")}/min</dd></div>
            </dl>
            <Result tone={won ? "ok" : s.status === "down" || s.status === "slow" ? "warn" : "info"}>
                {won ? `You kept ${traffic.toLocaleString("en-IN")} visitors a minute fast. ${auto ? "Autoscaling added servers only when needed, which is how the cloud keeps costs down." : "Now try autoscaling: it adds and removes servers for you."}`
                    : s.status === "down" ? "The servers are overloaded and requests are failing. Add servers or switch on autoscaling."
                    : s.status === "slow" ? "Pages are getting slow. Each server handles about " + SERVER_CAPACITY.toLocaleString("en-IN") + " visitors a minute comfortably."
                    : `Challenge: push traffic to ${GOAL.toLocaleString("en-IN")}+ visitors a minute and keep the site healthy.`}
            </Result>
        </div>
    );
}
