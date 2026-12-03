import { Link } from "react-router-dom";
import DomainPlayground from "@/Components/Playground/DomainPlayground";
import FindYourTeam from "@/Components/Home/FindYourTeam";
import { ALL_DOMAINS, CHAPTER } from "@/data/site";
import "@/Components/Home/home.css";

/** /teams: every team in one place, then the three-question team finder. */
export default function TeamsIndex() {
    const tech = ALL_DOMAINS.filter((d) => d.category === "tech").length;
    return (
        <div className="page teams-index">
            <section className="wrap">
                <header className="page-hero">
                    <nav className="crumbs t-mono" aria-label="Breadcrumb"><Link to="/">home</Link><span aria-hidden="true">/</span><span aria-current="page">teams</span></nav>
                    <h1 className="t-display">Teams</h1>
                    <p className="t-body-l">
                        {CHAPTER.name} {CHAPTER.college} runs {ALL_DOMAINS.length} teams: {tech} technical and {ALL_DOMAINS.length - tech} that make events, design and
                        stories happen. Every team page has a short activity that shows what the team actually does.
                    </p>
                </header>
            </section>
            <DomainPlayground />
            <FindYourTeam />
        </div>
    );
}
