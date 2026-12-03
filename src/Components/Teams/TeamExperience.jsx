import { lazy, Suspense } from "react";
import { TEAM_CONTENT } from "@/data/teams";
import { useInView } from "@/lib/hooks";
import "./experiences/xp.css";
import "./teams.css";

const REGISTRY = {
    web: lazy(() => import("./experiences/WebPlayground")),
    design: lazy(() => import("./experiences/DesignStudio")),
    cyber: lazy(() => import("./experiences/PhishingChallenge")),
    aiml: lazy(() => import("./experiences/Classifier")),
    dsa: lazy(() => import("./experiences/BinarySearch")),
    android: lazy(() => import("./experiences/AppBuilder")),
    cloud: lazy(() => import("./experiences/ScaleSim")),
    media: lazy(() => import("./experiences/PhotoFramer")),
    docs: lazy(() => import("./experiences/ClearWriting")),
    management: lazy(() => import("./experiences/EventPlanner")),
    pr: lazy(() => import("./experiences/PostComposer")),
};

/** The "try it" panel for a team: instruction first, then the experience (loaded when it scrolls near). */
export default function TeamExperience({ domain, compact = false }) {
    const content = TEAM_CONTENT[domain.id];
    const Comp = REGISTRY[content?.experience];
    const [ref, inView] = useInView({ margin: "200px" });
    if (!Comp) return null;
    return (
        <div className={`try ${compact ? "try--compact" : ""}`} ref={ref} style={{ "--c": domain.color }} data-c={`${domain.shortName}Experience`}>
            <div className="try__how">
                <span className="try__badge t-mono">Try it · about 10 seconds</span>
                <p>{content.try}</p>
            </div>
            <div className="try__stage" data-xp={content.experience}>
                {inView ? (
                    <Suspense fallback={<div className="try__wait t-mono">loading…</div>}><Comp /></Suspense>
                ) : <div className="try__wait" />}
            </div>
        </div>
    );
}
