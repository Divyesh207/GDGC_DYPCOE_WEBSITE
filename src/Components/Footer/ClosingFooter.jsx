import { useRef } from "react";
import { Link } from "react-router-dom";
import { Btn } from "@/Components/brand/Brand";
import { FragmentTray } from "@/Components/Fragments/Fragments";
import { useFragments } from "@/Components/Fragments/context";
import { ALL_DOMAINS, CHAPTER, SOCIALS } from "@/data/site";
import { useInView } from "@/lib/hooks";
import "./footer.css";

/** Footer: the closing brackets frame one clear action, then navigation and official links. */
export default function ClosingFooter() {
    const { find } = useFragments();
    const taps = useRef(0);
    const [ref, inView] = useInView({ margin: "-10% 0px", once: true });
    const tech = ALL_DOMAINS.filter((d) => d.category === "tech");
    const non = ALL_DOMAINS.filter((d) => d.category === "nonTech");
    const onCopyright = () => { taps.current += 1; if (taps.current >= 5) find("red"); };

    return (
        <footer className={`foot night ${inView ? "is-in" : ""}`} ref={ref} data-c="ClosingFooter">
            <div className="wrap">
                <div className="foot__close">
                    <svg className="foot__br foot__br--l" viewBox="0 0 170 360" aria-hidden="true"><g strokeWidth="40" strokeLinecap="round"><line x1="150" y1="20" x2="20" y2="180" stroke="#EA4335" /><line x1="20" y1="180" x2="150" y2="340" stroke="#4285F4" /></g></svg>
                    <div className="foot__cta">
                        <p className="t-mono foot__kicker">Step between the brackets</p>
                        <h2 className="t-h1">Build, explore, innovate and connect with us.</h2>
                        <p className="t-body-l">Membership is free. Join on the GDG community page to get every event announcement, then come and meet the teams.</p>
                        <div className="foot__actions">
                            <Btn href={CHAPTER.communityUrl}>Join GDGC DYPCOE</Btn>
                            <Btn to="/teams#find-your-team" variant="secondary">Find your team</Btn>
                        </div>
                        <ul className="foot__socials" aria-label="Official social media">
                            {SOCIALS.map((s) => (
                                <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer"><b>{s.label}</b><span className="t-mono">{s.handle}</span></a></li>
                            ))}
                        </ul>
                    </div>
                    <svg className="foot__br foot__br--r" viewBox="0 0 170 360" aria-hidden="true"><g strokeWidth="40" strokeLinecap="round"><line x1="20" y1="20" x2="150" y2="180" stroke="#34A853" /><line x1="150" y1="180" x2="20" y2="340" stroke="#FBBC04" /></g></svg>
                </div>

                <div className="foot__links">
                    <div>
                        <p className="foot__h">{CHAPTER.name} · {CHAPTER.college}</p>
                        <p className="t-small">{CHAPTER.collegeFull}, {CHAPTER.city}</p>
                        <a className="t-small" href={`mailto:${CHAPTER.email}`}>{CHAPTER.email}</a>
                        <a className="t-small" href={CHAPTER.communityUrl} target="_blank" rel="noreferrer">GDG community page ↗</a>
                        <a className="t-small" href={CHAPTER.mapsUrl} target="_blank" rel="noreferrer">Find us on the map ↗</a>
                    </div>
                    <div>
                        <p className="foot__h">Tech teams</p>
                        {tech.map((d) => <Link key={d.id} className="t-small" to={d.path}>{d.name}</Link>)}
                    </div>
                    <div>
                        <p className="foot__h">Non-tech teams</p>
                        {non.map((d) => <Link key={d.id} className="t-small" to={d.path}>{d.name}</Link>)}
                    </div>
                    <div>
                        <p className="foot__h">Chapter</p>
                        <Link className="t-small" to="/about">About us</Link>
                        <Link className="t-small" to="/events">Events</Link>
                        <Link className="t-small" to="/#faq">FAQ</Link>
                        <Link className="t-small" to="/#contact">Contact</Link>
                        <Link className="t-small" to="/#join">Make your badge</Link>
                        <Link className="t-small" to="/event-registration">Register for an event</Link>
                    </div>
                </div>

                <div className="foot__bottom">
                    <button type="button" className="t-mono foot__copy" onClick={onCopyright}>© {new Date().getFullYear()} {CHAPTER.name} {CHAPTER.college}</button>
                    <span className="t-mono foot__muted">Built by the GDGC DYPCOE Web Development team · press <kbd>/</kbd> to search</span>
                    <span className="t-mono foot__frag" title="Four hidden fragments are tucked around the site.">hidden fragments <FragmentTray /></span>
                </div>
            </div>
        </footer>
    );
}
