import { useEffect } from "react";
import { Btn, Chevron } from "@/Components/brand/Brand";
import { useFragments } from "@/Components/Fragments/context";

/** 404: replaces the old silent redirect, and hides the blue fragment. */
export default function NotFound() {
    const { find } = useFragments();
    useEffect(() => { find("blue"); }, [find]);
    return (
        <section className="page notfound">
            <div className="wrap" style={{ display: "grid", justifyItems: "center", textAlign: "center", gap: 20, paddingBottom: 96 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "4vw" }} aria-hidden="true">
                    <Chevron side="left" arm={110} stroke={28} style={{ width: "clamp(56px, 18vw, 120px)", height: "auto" }} />
                    <span className="t-display" style={{ color: "var(--ink-3)" }}>404</span>
                    <Chevron side="right" arm={110} stroke={28} style={{ width: "clamp(56px, 18vw, 120px)", height: "auto" }} />
                </div>
                <h1 className="t-h1" style={{ margin: 0 }}>Nothing between these brackets</h1>
                <p className="t-body-l" style={{ margin: 0 }}>This page doesn’t exist, but you did find a blue fragment.</p>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
                    <Btn to="/">Back home</Btn>
                    <Btn to="/about" variant="secondary">About the chapter</Btn>
                </div>
            </div>
        </section>
    );
}
