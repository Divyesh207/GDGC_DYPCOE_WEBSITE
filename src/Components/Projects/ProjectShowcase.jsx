import { ALL_DOMAINS } from "@/data/site";
import { projectsFor } from "@/data/projects";
import { cld } from "@/lib/img";
import "./projects.css";

/**
 * Member projects, from data/projects.js. Renders nothing until there is at least one real
 * project, so pages never show an empty "coming soon" block.
 */
export default function ProjectShowcase({ teamId, title = "Built by members", headingLevel = 2 }) {
    const list = projectsFor(teamId);
    if (!list.length) return null;
    const H = `h${headingLevel}`;
    return (
        <section className="projects" aria-labelledby={`projects-${teamId || "all"}`}>
            <H className="t-h2" id={`projects-${teamId || "all"}`}>{title}</H>
            <ul className="projects__grid">
                {list.map((p) => {
                    const teams = ALL_DOMAINS.filter((d) => p.teamIds?.includes(d.id));
                    return (
                        <li key={p.id} className="project card" style={{ "--c": teams[0]?.color || "var(--blue)" }}>
                            {p.image && (
                                <img className="project__img" src={cld(p.image.src, 720)} alt={p.image.alt} width={p.image.width} height={p.image.height} loading="lazy" decoding="async" />
                            )}
                            <div className="project__body">
                                <p className="t-mono project__meta">{teams.map((d) => d.shortName).join(" · ")}{p.year ? ` · ${p.year}` : ""}</p>
                                <h3 className="t-h3">{p.title}</h3>
                                <p className="t-small">{p.summary}</p>
                                {p.stack?.length > 0 && <ul className="project__stack">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>}
                                {p.builders?.length > 0 && <p className="t-small project__by">By {p.builders.join(", ")}</p>}
                                <p className="project__links">
                                    {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live ↗<span className="sr-only"> {p.title} (opens in a new tab)</span></a>}
                                    {p.repo && <a href={p.repo} target="_blank" rel="noreferrer">Code ↗<span className="sr-only"> for {p.title} (opens in a new tab)</span></a>}
                                </p>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}
