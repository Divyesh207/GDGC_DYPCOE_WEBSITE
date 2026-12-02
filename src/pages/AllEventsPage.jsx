import { Link } from "react-router-dom";
import { Btn } from "@/Components/brand/Brand";
import { BoardingPass } from "@/Components/Events/EventTicket";
import { EventLedger } from "@/Components/Home/EventsSection";
import { nextEvent } from "@/data/events";
import { CHAPTER } from "@/data/site";
import "@/Components/Home/home.css";

export default function AllEvents() {
    return (
        <section className="page">
            <div className="wrap" style={{ "--key": "var(--green)" }}>
                <header className="page-hero">
                    <nav className="crumbs t-mono" aria-label="Breadcrumb"><Link to="/">home</Link><span>/</span><span>events</span></nav>
                    <h1 className="t-display">Events</h1>
                    <p className="t-body-l">Workshops, talks and hackathons by {CHAPTER.name} {CHAPTER.college}. Only events the chapter has verified are listed; the official schedule lives on the GDG community page.</p>
                    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                        <Btn href={CHAPTER.communityUrl}>Schedule on GDG community</Btn>
                        <Btn to="/event-registration" variant="secondary">Event registration</Btn>
                    </div>
                </header>
                <div style={{ marginBottom: 56 }}><BoardingPass event={nextEvent()} /></div>
                <h2 className="t-h2">Archive</h2>
                <EventLedger />
                <div style={{ height: 96 }} />
            </div>
        </section>
    );
}
