import { Link } from "react-router-dom";
import { Btn } from "@/Components/brand/Brand";
import TeamExperience from "./TeamExperience";
import { TEAM_CONTENT } from "@/data/teams";
import DomainTeam from "@/Components/Domains/DomainTeam";
import { mergedTeam } from "@/lib/teamData";
import { ALL_DOMAINS, CHAPTER } from "@/data/site";
import { useReveal } from "@/lib/hooks";
import { CodeField } from "@/Components/Motion/Motion";
import ProjectShowcase from "@/Components/Projects/ProjectShowcase";
import { projectsFor } from "@/data/projects";
import "./teams.css";

export default function TeamPage({ domain }) {
    const ref = useReveal();
    const c = TEAM_CONTENT[domain.id];
    const Icon = domain.icon;
    const others = ALL_DOMAINS.filter((d) => d.id !== domain.id);
    const idx = ALL_DOMAINS.findIndex((d) => d.id === domain.id);
    const next = ALL_DOMAINS[(idx + 1) % ALL_DOMAINS.length];

    return (
        <div className="teampage" ref={ref} style={{ "--c": domain.color, "--key": domain.color }}>
            <header className={`team-hero motif motif--${c.experience}`} onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
                e.currentTarget.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
            }}>
                {/* the team's real tools, drifting in the hero and leaning away from the pointer */}
                <div className="team-hero__float" aria-hidden="true">
                    {c.tools.slice(0, 6).map((t, i) => <span key={t} style={{ "--i": i }}>{t}</span>)}
                </div>
                <div className="wrap team-hero__inner">
                    <p className="crumbs t-mono"><Link to="/">home</Link><span>/</span><Link to="/teams">teams</Link><span>/</span><span>{domain.shortName}</span></p>
                    <div className="team-hero__title">
                        <span className="team-hero__icon">
                            {Icon && <Icon aria-hidden="true" />}
                            <span className="team-hero__orbit" aria-hidden="true"><i /><i /><i /><i /></span>
                        </span>
                        <div>
                            <p className="t-mono team-hero__kind">{domain.category === "tech" ? "Tech team" : "Non-tech team"}</p>
                            <h1 className="t-display team-hero__name" style={{ viewTransitionName: `team-title-${domain.id}` }} aria-label={domain.name}>
                                {domain.name.split(" ").map((w, wi, all) => (
                                    <span className="team-hero__word" key={wi} aria-hidden="true">
                                        {[...w].map((ch, ci) => <span key={ci} style={{ "--k": all.slice(0, wi).join("").length + ci }}>{ch}</span>)}
                                    </span>
                                ))}
                            </h1>
                        </div>
                    </div>
                    <p className="team-hero__tagline"><span>{c.tagline}</span></p>
                    <p className="t-body-l team-hero__intro">{c.intro}</p>
                    <div className="team-hero__ctas">
                        <Btn href="#try" onClick={(e) => { e.preventDefault(); document.getElementById("try")?.scrollIntoView({ behavior: "smooth" }); }}>Try what we do</Btn>
                        <Btn variant="secondary" href={CHAPTER.communityUrl}>Join GDGC on GDG community</Btn>
                    </div>
                </div>
            </header>

            <section className="wrap team-section" id="try" aria-labelledby="try-title">
                <h2 className="t-h2" id="try-title">Try what the {domain.shortName || domain.name} team does</h2>
                <TeamExperience domain={domain} />
            </section>

            <section className="wrap team-section team-learn" aria-label="What you learn and build">
                {[["What you’ll learn", c.learn], ["What you can build", c.build], ["Tools you’ll use", c.tools]].map(([h, items], k) => (
                    <div key={h} className="reveal">
                        <span className="team-learn__n t-mono">0{k + 1}</span>
                        <h2 className="t-h3">{h}</h2>
                        {k < 2 ? <ul>{items.map((x) => <li key={x}>{x}</li>)}</ul>
                            : <p className="team-tools">{items.map((t) => <span key={t}>{t}</span>)}</p>}
                    </div>
                ))}
            </section>

            {/* Appears only once data/projects.js lists a real project for this team. */}
            {projectsFor(domain.id).length > 0 && (
                <div className="wrap team-section"><ProjectShowcase teamId={domain.id} title={`Built by the ${domain.shortName} team`} /></div>
            )}

            <section className="wrap team-section team-people reveal" aria-labelledby="people-title">
                <h2 className="t-h2" id="people-title">The people on this team</h2>
                <DomainTeam team={mergedTeam(domain)} domainColor={domain.color} />
                <p className="t-small">Lead names come from this site and the official <a href={CHAPTER.communityUrl} target="_blank" rel="noreferrer">GDG community page</a>.</p>
            </section>

            <section className="team-join">
                <CodeField />
                <div className="wrap team-join__inner reveal">
                    <h2 className="t-h1">Want to be on the {domain.shortName || domain.name} team?</h2>
                    <p className="t-body-l">Become a GDGC DYPCOE member on the GDG community page. Team recruitment is announced at our events and on our social channels.</p>
                    <div className="team-hero__ctas">
                        <Btn href={CHAPTER.communityUrl}>Become a member</Btn>
                        <Btn to="/teams#find-your-team" variant="secondary">Not sure? Find your team</Btn>
                        <Btn to={next.path} variant="ghost" brackets={false}>Next: {next.name} →</Btn>
                    </div>
                    <nav className="team-others" aria-label="Other teams">
                        {others.map((d) => <Link key={d.id} to={d.path} style={{ "--c": d.color }}><i />{d.shortName || d.name}</Link>)}
                    </nav>
                </div>
            </section>
        </div>
    );
}
