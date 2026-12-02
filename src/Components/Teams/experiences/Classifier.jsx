import { useEffect, useRef, useState } from "react";
import { knnPredict } from "@/lib/teamLogic";
import { Result } from "./shared";

const CLASSES = { red: "#EA4335", blue: "#4285F4" };
const SAMPLE = [[0.2, 0.25, "red"], [0.3, 0.4, "red"], [0.15, 0.6, "red"], [0.7, 0.3, "blue"], [0.8, 0.65, "blue"], [0.65, 0.75, "blue"]];

/** k-nearest-neighbours classifier on a 2D board: place examples, the model shades the board. */
export default function Classifier() {
    const canvas = useRef(null);
    const [points, setPoints] = useState([]);
    const [cls, setCls] = useState("red");
    const [k, setK] = useState(3);

    useEffect(() => {
        const c = canvas.current;
        if (!c) return;
        const g = c.getContext("2d");
        const W = c.width, H = c.height, cell = 12;
        g.clearRect(0, 0, W, H);
        if (points.length >= 2) {
            for (let y = 0; y < H; y += cell) for (let x = 0; x < W; x += cell) {
                const p = knnPredict(points, (x + cell / 2) / W, (y + cell / 2) / H, k);
                g.fillStyle = CLASSES[p] + "33";
                g.fillRect(x, y, cell, cell);
            }
        }
        points.forEach((p) => {
            g.beginPath(); g.arc(p.x * W, p.y * H, 9, 0, Math.PI * 2);
            g.fillStyle = CLASSES[p.c]; g.fill(); g.lineWidth = 3; g.strokeStyle = "#ffffff"; g.stroke();
        });
    }, [points, k]);

    const add = (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPoints((ps) => [...ps, { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, c: cls }].slice(-60));
    };
    const reds = points.filter((p) => p.c === "red").length, blues = points.length - reds;

    return (
        <div className="xp xp-ai">
            <div className="xp-row">
                <span className="xp-label">I’m placing:</span>
                {Object.entries(CLASSES).map(([c, hex]) => (
                    <button key={c} type="button" className="chip" aria-pressed={cls === c} style={{ "--c": hex }} onClick={() => setCls(c)}><i />{c} examples</button>
                ))}
            </div>
            <canvas ref={canvas} width="560" height="300" className="xp-ai__board" onPointerDown={add} role="img"
                aria-label={`Classifier board with ${reds} red and ${blues} blue examples`} />
            <div className="xp-row">
                <label className="xp-slider"><span className="t-small">Neighbours to ask (k = {k})</span>
                    <input type="range" min="1" max="7" step="2" value={k} onChange={(e) => setK(+e.target.value)} />
                </label>
                <button type="button" className="chip" onClick={() => setPoints(SAMPLE.map(([x, y, c]) => ({ x, y, c })))}>Load sample</button>
                <button type="button" className="chip" onClick={() => setPoints([])}>Clear</button>
            </div>
            <Result tone={reds && blues ? "ok" : "info"}>
                {reds && blues
                    ? `The shading is the model’s prediction: each spot takes the colour most of its ${k} nearest examples have. Add an example near the border and watch it move. That’s training.`
                    : "Add at least one red and one blue example to train the model."}
            </Result>
        </div>
    );
}
