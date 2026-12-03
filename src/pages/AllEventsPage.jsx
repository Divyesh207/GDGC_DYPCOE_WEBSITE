import { Link } from "react-router-dom";
import { Btn } from "@/Components/brand/Brand";
import { BoardingPass } from "@/Components/Events/EventTicket";
import { EventLedger } from "@/Components/Home/EventsSection";
import { nextEvent, pastEvents, verifiedEvents } from "@/data/events";
import { CHAPTER } from "@/data/site";
import { useReveal } from "@/lib/hooks";
import "@/Components/Home/home.css";
import "./events.css";

/** /events: what's next, the numbers so far, and every verified past event. */
export default function AllEvents() {
    const ref = useReveal();
    const all = verifiedEvents();
    const past = pastEvents();
    const rsvps = all.reduce((n, e) => n + (e.rsvps || 0), 0);
    const years = new Set(all.map((e) => e.date.slice(0, 4)));
    return (
        <div className="page events-page" ref={ref}>
            <section className="wrap" style={{ "--key": "var(--green)" }}>
                <header className="page-hero">
                    <nav className="crumbs t-mono" aria-label="Breadcrumb"><Link to="/">home</Link><span aria-hidden="true">/</span><span aria-current="page">events</span></nav>
                    <h1 className="t-display">Events</h1>
                    <p className="t-body-l">Workshops, talks and hackathons by {CHAPTER.name} {CHAPTER.college}. Every event here is on our official GDG community page, which is also where you RSVP.</p>
                    <div className="page-hero__actions">
                        <Btn href={CHAPTER.communityUrl}>Follow on GDG community</Btn>
                        <Btn to="/event-registration" variant="secondary">How to register</Btn>
                    </div>
                </header>

                <div className="events-page__next reveal">
                    <BoardingPass event={nextEvent()} level={2} />
                </div>

                {all.length > 0 && (
                    <dl className="stat-row reveal" aria-label="Events so far">
                        <div><dt>Events listed</dt><dd>{all.length}</dd></div>
                        {rsvps > 0 && <div><dt>RSVPs on GDG community</dt><dd>{rsvps.toLocaleString("en-IN")}</dd></div>}
                        <div><dt>Academic years</dt><dd>{years.size}</dd></div>
                    </dl>
                )}
                <p className="t-small events-page__note reveal">RSVP totals count only the events whose community page shows them.</p>
            </section>

            {past.length > 0 && (
                <section className="band events-page__archive" aria-labelledby="archive-title">
                    <div className="wrap" style={{ "--key": "var(--green)" }}>
                        <h2 className="t-h1" id="archive-title">Past events</h2>
                        <EventLedger />
                    </div>
                </section>
            )}
        </div>
    );
}
