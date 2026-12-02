import { Link } from "react-router-dom";
import { Btn, EmptyState } from "@/Components/brand/Brand";
import { ABOUT_TEXT, ALL_DOMAINS, CHAPTER, PULSE, SOCIALS } from "@/data/site";
import { ORGANISERS, PREVIOUS_ORGANISERS } from "@/data/team";
import { TEAM_CONTENT } from "@/data/teams";
import { useReveal } from "@/lib/hooks";
import "./about.css";

const PROGRAMME = [
    ["Peer-led technical growth", "Members learn Google technologies and industry tools through hands-on, peer-to-peer workshops and events."],
    ["Solving real problems", "Members build solutions for local organisations and communities, turning what they learn into real experience."],
    ["Visibility and inspiration", "The community is a place to show prototypes and to meet people whose work inspires you."],
];

export default function AboutUs() {
    const ref = useReveal();
    return (
        <div className="page about" ref={ref}>
            <section className="wrap">
                <header className="page-hero">
                    <nav className="crumbs t-mono" aria-label="Breadcrumb"><Link to="/">home</Link><span>/</span><span>about</span></nav>
                    <h1 className="t-display">About GDGC DYPCOE</h1>
                    <p className="t-body-l">{ABOUT_TEXT}</p>
                </header>

                <div className="about__split">
                    <figure className="about__photo reveal">
                        <img src="/img/team-2-1600.webp" srcSet="/img/team-2-800.webp 800w, /img/team-2-1600.webp 1600w" sizes="(max-width: 900px) 100vw, 55vw"
                            alt="GDG on Campus DYPCOE members together" width="1600" height="900" loading="eager" decoding="async" />
                        <figcaption className="t-mono">{CHAPTER.name} · {CHAPTER.college} · {CHAPTER.cycle}</figcaption>
                    </figure>
                    <div className="about__copy reveal">
                        <h2 className="t-h2">What GDG on Campus is</h2>
                        <p className="t-body-l">
                            Google Developer Groups on Campus are university-based communities for students interested in Google developer technologies.
                            Students from any programme who want to grow as developers are welcome. Until 2024 the programme was called Google Developer Student Clubs (GDSC).
                        </p>
                        <p className="t-body-l">Today the chapter has <b>{PULSE.memberCount.toLocaleString("en-IN")} members</b> on its GDG community page (as of {PULSE.memberCountAsOf}).</p>
                        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                            <Btn href={CHAPTER.communityUrl}>Become a member (free)</Btn>
                            <Btn to="/#playground" variant="secondary">Explore the teams</Btn>
                        </div>
                    </div>
                </div>
            </section>

            <section className="band">
                <div className="wrap">
                    <h2 className="t-h1 reveal" style={{ marginTop: 0 }}>What the programme offers</h2>
                    <ol className="about__opps">
                        {PROGRAMME.map(([t, d], i) => (
                            <li key={t} className="card reveal" style={{ "--c": ["var(--blue)", "var(--green)", "var(--red)"][i] }}>
                                <span className="t-mono">0{i + 1}</span>
                                <h3 className="t-h3">{t}</h3>
                                <p className="t-small">{d}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="band band--tint">
                <div className="wrap">
                    <h2 className="t-h1 reveal" style={{ marginTop: 0 }}>Organisers</h2>
                    <ul className="about__people reveal">
                        {ORGANISERS.map((o) => (
                            <li key={o.id} style={{ "--c": o.strapColor }}>
                                <img src={o.photo} alt="" width="72" height="96" loading="lazy" />
                                <div><b>{o.name}</b><span className="t-mono">{o.role}</span></div>
                            </li>
                        ))}
                        {PREVIOUS_ORGANISERS.map((o) => (
                            <li key={o.name} style={{ "--c": "var(--line-strong)" }}>
                                <span className="about__ph" aria-hidden="true">{o.name[0]}</span>
                                <div><b>{o.name}</b><span className="t-mono">{o.role}</span></div>
                            </li>
                        ))}
                    </ul>
                    <h2 className="t-h2 reveal" style={{ marginTop: 56 }}>Eleven teams</h2>
                    <ul className="about__teams reveal">
                        {ALL_DOMAINS.map((d) => (
                            <li key={d.id} style={{ "--c": d.color }}>
                                <Link to={d.path}><b>{d.name}</b><span>{TEAM_CONTENT[d.id].tagline}</span></Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="band">
                <div className="wrap about__grid2">
                    <div className="reveal">
                        <h2 className="t-h2">Projects by members</h2>
                        <EmptyState title="Project showcase coming soon">
                            We’re collecting projects members have built. Built something with the chapter? Tell us on {SOCIALS[0].label} ({SOCIALS[0].handle}).
                        </EmptyState>
                    </div>
                    <div className="reveal">
                        <h2 className="t-h2">Member stories</h2>
                        <EmptyState title="Stories coming soon">
                            We’ll share members’ own words about the chapter here, with their permission. We don’t write testimonials for people.
                        </EmptyState>
                    </div>
                </div>
            </section>

            <section className="band band--tint">
                <div className="wrap about__cta reveal">
                    <h2 className="t-h1">Follow the chapter</h2>
                    <p className="t-body-l">Our official accounts (still under the GDSC name) and the community page where events are announced.</p>
                    <ul className="about__socials">
                        <li><a href={CHAPTER.communityUrl} target="_blank" rel="noreferrer"><b>GDG community</b><span className="t-mono">events & membership</span></a></li>
                        {SOCIALS.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer"><b>{s.label}</b><span className="t-mono">{s.handle}</span></a></li>)}
                    </ul>
                </div>
            </section>
        </div>
    );
}
