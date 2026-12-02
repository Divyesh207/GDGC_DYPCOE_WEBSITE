import { useMemo, useState } from "react";
import { Btn, EmptyState, SectionHead } from "@/Components/brand/Brand";
import { BoardingPass, TicketStub } from "@/Components/Events/EventTicket";
import EventWheel from "@/Components/Events/EventWheel";
import { nextEvent, pastEvents, verifiedEvents } from "@/data/events";
import { CHAPTER } from "@/data/site";
import { useReducedMotion, useReveal } from "@/lib/hooks";
import { useScrollContext } from "@/context/ScrollContext";

export function EventLedger({ limit }) {
    const all = verifiedEvents().slice().reverse();
    const types = useMemo(() => ["All", ...new Set(all.map((e) => e.type).filter(Boolean))], [all]);
    const [type, setType] = useState("All");
    const list = all.filter((e) => type === "All" || e.type === type).slice(0, limit || undefined);

    if (!all.length) {
        return (
            <EmptyState title="No events published yet" action={<Btn href={CHAPTER.communityUrl} variant="secondary" size="sm">Events on GDG community</Btn>}>
                The official GDG community page lists everything that’s scheduled.
            </EmptyState>
        );
    }
    return (
        <>
            {types.length > 2 && (
                <div className="ledger__filters" role="group" aria-label="Filter events by type">
                    {types.map((t) => <button key={t} type="button" className="chip" aria-pressed={type === t} onClick={() => setType(t)}><i />{t}</button>)}
                </div>
            )}
            <div className="ledger stagger">{list.map((e, i) => <TicketStub key={e.id} event={e} featured={i === 0 && type === "All"} />)}</div>
        </>
    );
}

export default function EventsSection() {
    const ref = useReveal();
    const { eventsRef } = useScrollContext();
    const reduced = useReducedMotion();
    const past = pastEvents().slice().reverse(); // oldest first, so scrolling moves forward in time
    return (
        <section id="events" ref={(el) => { ref.current = el; eventsRef.current = el; }} className="band" data-key="#34A853" aria-labelledby="events-title" data-c="EventsSection">
            <div className="wrap" style={{ "--key": "var(--green)" }}>
                <SectionHead eyebrow="Events" title="Workshops, talks and hackathons" id="events-title">
                    Everything here comes from our official GDG community page, where you can RSVP to the next one.
                </SectionHead>
                <div className="events__next reveal"><BoardingPass event={nextEvent()} /></div>
                <h3 className="t-h3 events__past reveal">Past events</h3>
                {past.length > 1 && !reduced ? <EventWheel events={past} /> : <div className="reveal"><EventLedger limit={6} /></div>}
                <div className="events__more reveal">
                    <Btn href={CHAPTER.communityUrl}>Get notified about new events</Btn>
                    <Btn to="/allEvents" variant="secondary">All events</Btn>
                </div>
            </div>
        </section>
    );
}
