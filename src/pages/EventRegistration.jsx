import { Link } from "react-router-dom";
import { Btn } from "@/Components/brand/Brand";
import { TicketStub } from "@/Components/Events/EventTicket";
import { pastEvents, upcomingEvents } from "@/data/events";
import { CHAPTER } from "@/data/site";
import { useReveal } from "@/lib/hooks";
import "@/Components/Home/home.css";
import "./events.css";

const STEPS = [
    ["Join the chapter", "Become a member on our GDG community page. It is free."],
    ["RSVP to the event", "Open the event on GDG community and press RSVP. That is your registration; there is no second form."],
    ["Show up", "GDG community sends you the event details by email. Bring yourself, and your laptop for hands-on sessions."],
];

/**
 * Registration happens on GDG community, so this page explains the two steps and links
 * straight to the events with open RSVPs. It collects no personal data.
 */
export default function EventRegistration() {
    const ref = useReveal();
    const open = upcomingEvents();
    const recent = pastEvents().slice(0, 2);
    return (
        <div className="page register" ref={ref} style={{ "--key": "var(--green)" }}>
            <section className="wrap">
                <header className="page-hero">
                    <nav className="crumbs t-mono" aria-label="Breadcrumb"><Link to="/">home</Link><span aria-hidden="true">/</span><Link to="/events">events</Link><span aria-hidden="true">/</span><span aria-current="page">register</span></nav>
                    <h1 className="t-display">Register for an event</h1>
                    <p className="t-body-l">Every {CHAPTER.name} {CHAPTER.college} event takes RSVPs on the official GDG community page. Here is the whole process.</p>
                </header>

                <ol className="steps reveal">
                    {STEPS.map(([t, d], i) => (
                        <li key={t} className="card">
                            <span className="steps__n t-mono" aria-hidden="true">0{i + 1}</span>
                            <h2 className="t-h3">{t}</h2>
                            <p className="t-small">{d}</p>
                        </li>
                    ))}
                </ol>
                <div className="page-hero__actions reveal">
                    <Btn href={CHAPTER.communityUrl}>Join the chapter (free)</Btn>
                    <Btn to="/events" variant="secondary">See all events</Btn>
                </div>
            </section>

            <section className="band" aria-labelledby="open-title">
                <div className="wrap">
                    <h2 className="t-h1" id="open-title">{open.length ? "RSVPs open now" : "No RSVPs open right now"}</h2>
                    {open.length ? (
                        <div className="ledger">{open.map((e) => <TicketStub key={e.id} event={e} />)}</div>
                    ) : (
                        <>
                            <p className="t-body-l register__lede">The next event will be listed here and on GDG community as soon as it is announced. Members get an email when RSVPs open.</p>
                            {recent.length > 0 && (
                                <>
                                    <h3 className="t-h3 register__recent">Most recent</h3>
                                    <div className="ledger">{recent.map((e) => <TicketStub key={e.id} event={e} />)}</div>
                                </>
                            )}
                        </>
                    )}
                </div>
            </section>
        </div>
    );
}
