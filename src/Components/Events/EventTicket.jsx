import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Btn, Mark } from "@/Components/brand/Brand";
import { ALL_DOMAINS, CHAPTER } from "@/data/site";
import { formatDate } from "@/data/events";
import { downloadIcs } from "@/lib/ics";
import "./events.css";

const domainOf = (e) => ALL_DOMAINS.find((d) => e.domainIds?.includes(d.id));

/** The next-event boarding pass. With no verified upcoming event it shows an honest "being planned" state. */
export function BoardingPass({ event, level = 3 }) {
    const H = `h${level}`;
    const [torn, setTorn] = useState(false);
    const drag = useRef(null);
    const stub = useRef(null);
    const dom = event && domainOf(event);

    const onDown = (e) => {
        if (!event) return;
        drag.current = { x: e.clientX, y: e.clientY };
        e.currentTarget.setPointerCapture?.(e.pointerId);
    };
    const onMove = (e) => {
        if (!drag.current || !stub.current) return;
        const dx = Math.max(0, e.clientX - drag.current.x), dy = Math.min(0, e.clientY - drag.current.y);
        stub.current.style.transform = `translate(${dx}px, ${dy}px) rotate(${dx / 30}deg)`;
        if (dx > 90 || dy < -90) { drag.current = null; setTorn(true); downloadIcs(event); }
    };
    const onUp = () => { drag.current = null; if (stub.current && !torn) stub.current.style.transform = ""; };

    return (
        <div className={`pass ${torn ? "pass--torn" : ""}`} data-c="BoardingPass">
            <div className="pass__main">
                <p className="t-mono pass__kicker">{event ? `NEXT EVENT · ${event.type || "EVENT"}` : "NEXT EVENT · BEING PLANNED"}</p>
                <H className="t-h2 pass__title">{event ? <Link to={`/events/${event.id}`}>{event.title}</Link> : "The next event will be announced soon"}</H>
                {event ? (
                    <dl className="pass__fields">
                        <div><dt>GATE</dt><dd>{event.venue || "DYPCOE"}</dd></div>
                        {event.time && <div><dt>BOARDS</dt><dd>{event.time}</dd></div>}
                        <div><dt>TRACK</dt><dd>{dom?.shortName || "All"}</dd></div>
                        <div><dt>DATE</dt><dd>{formatDate(event.date)}</dd></div>
                    </dl>
                ) : (
                    <p className="pass__empty">Events are announced on our GDG community page first. Follow the chapter there and you’ll get an email when RSVPs open.</p>
                )}
                <div className="pass__actions">
                    {event ? (
                        <>
                            <Btn href={event.rsvpUrl || event.url || CHAPTER.communityUrl}>RSVP</Btn>
                            <Btn variant="secondary" onClick={() => downloadIcs(event)}>Add to calendar</Btn>
                        </>
                    ) : (
                        <Btn href={CHAPTER.communityUrl}>Follow on GDG community</Btn>
                    )}
                </div>
            </div>
            <div className="pass__perf" aria-hidden="true" />
            <div ref={stub} className="pass__stub" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
                role={event ? "button" : undefined} tabIndex={event ? 0 : -1} aria-label={event ? "Tear stub to add to calendar" : undefined}
                onKeyDown={(e) => { if (event && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); setTorn(true); downloadIcs(event); } }}>
                <span className="t-mono">ADMIT</span>
                {event ? (
                    <b>{formatDate(event.date, { day: "2-digit" })}<small>{formatDate(event.date, { month: "short" })}</small></b>
                ) : (
                    <Mark size={26} />
                )}
                <span className="t-mono pass__tear">{event ? (torn ? "added ✓" : "tear → calendar") : "soon"}</span>
            </div>
        </div>
    );
}

/** Past/upcoming event as a ticket: date stub, perforation, details. */
export function TicketStub({ event, featured = false }) {
    const dom = domainOf(event);
    return (
        <article className={`ticket ${featured ? "ticket--featured" : ""}`} style={{ "--c": dom?.color || "var(--green)" }}>
            <div className="ticket__stub">
                <span className="t-mono">{formatDate(event.date, { month: "short" })}</span>
                <b>{formatDate(event.date, { day: "2-digit" })}</b>
                <span className="t-mono">{formatDate(event.date, { year: "numeric" })}</span>
            </div>
            <div className="ticket__body">
                <p className="t-mono ticket__type"><i />{event.type}{event.themes?.length ? ` · ${event.themes.join(" · ")}` : ""}</p>
                <h3 className="ticket__title"><Link to={`/events/${event.id}`} className="ticket__open">{event.title}</Link></h3>
                {event.summary && <p className="ticket__summary">{event.summary}</p>}
                <dl className="ticket__meta">
                    {event.venue && <div><dt>Where</dt><dd>{event.venue}</dd></div>}
                    {event.time && <div><dt>When</dt><dd>{event.time}</dd></div>}
                    {event.rsvps && <div><dt>RSVPs</dt><dd>{event.rsvps.toLocaleString("en-IN")}</dd></div>}
                </dl>
                <span className="ticket__link t-mono" aria-hidden="true">Details →</span>
            </div>
        </article>
    );
}
