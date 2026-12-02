import { Btn, SectionHead } from "@/Components/brand/Brand";
import { ABOUT_TEXT, CHAPTER, PULSE, TECH_DOMAINS, NONTECH_DOMAINS } from "@/data/site";
import { verifiedEvents } from "@/data/events";
import { useReveal } from "@/lib/hooks";
import CountUp from "@/Components/brand/CountUp";

const OFFERS = [
    { c: "var(--blue)", t: "Hands-on workshops", d: "Build something real in a session: an app, a model, a website." },
    { c: "var(--red)", t: "Tech talks and placement prep", d: "Speakers from industry, domain roadmaps and career guidance." },
    { c: "var(--yellow)", t: "Hackathons", d: "Team up and ship a project over a weekend, like TechSprint." },
    { c: "var(--green)", t: "Study groups", d: "Learn a Google technology together with Google’s community learning programmes." },
    { c: "var(--blue)", t: "Teams you can join", d: "Eleven teams where members run the chapter and build its projects." },
    { c: "var(--red)", t: "A wider network", d: "Events with other Pune GDG on Campus chapters, like WOW Pune." },
];

/** Who we are, in numbers we can source, plus what membership offers. */
export default function AboutChapter() {
    const ref = useReveal();
    const events = verifiedEvents();
    const biggest = events.reduce((m, e) => (e.rsvps > (m?.rsvps || 0) ? e : m), null);
    const stats = [
        { v: PULSE.memberCount, l: "members on the GDG community page", s: `as of ${PULSE.memberCountAsOf}` },
        { v: TECH_DOMAINS.length + NONTECH_DOMAINS.length, l: "teams", s: `${TECH_DOMAINS.length} tech · ${NONTECH_DOMAINS.length} non-tech` },
        biggest && { v: biggest.rsvps, l: "RSVPs for our biggest session", s: biggest.title },
        { v: events.length, l: "events on our community page", s: "since October 2025" },
    ].filter(Boolean);

    return (
        <section id="about" className="band about-chapter" ref={ref} data-key="#4285F4" aria-labelledby="about-title" data-c="AboutChapter">
            <div className="wrap">
                <div className="ac__intro">
                    <SectionHead eyebrow="Who we are" title="A student developer community at DYPCOE" id="about-title">{ABOUT_TEXT}</SectionHead>
                    <figure className="ac__photo clip-in parallax">
                        <img src="/img/team-2-800.webp" srcSet="/img/team-2-800.webp 800w, /img/team-2-1600.webp 1600w" sizes="(max-width: 900px) 100vw, 45vw"
                            alt="GDGC DYPCOE members together on campus" width="800" height="450" loading="lazy" decoding="async" />
                        <figcaption className="t-mono">GDGC DYPCOE members · {CHAPTER.cycle}</figcaption>
                    </figure>
                </div>
                <dl className="ac__stats count-in">
                    {stats.map((x) => <div key={x.l}><dt>{x.l}</dt><dd><CountUp value={x.v} /></dd><span className="t-mono">{x.s}</span></div>)}
                </dl>
                <p className="t-small ac__src reveal">Numbers from our <a href={CHAPTER.communityUrl} target="_blank" rel="noreferrer">official GDG community page</a>.</p>
                <h3 className="t-h2 ac__offers-title reveal">What you get as a member</h3>
                <ul className="ac__offers stagger">
                    {OFFERS.map((o) => <li key={o.t} style={{ "--c": o.c }}><b>{o.t}</b><span>{o.d}</span></li>)}
                </ul>
                <div className="ac__cta reveal">
                    <Btn href={CHAPTER.communityUrl}>Become a member (free)</Btn>
                    <Btn to="/about" variant="secondary">More about the chapter</Btn>
                </div>
            </div>
        </section>
    );
}
