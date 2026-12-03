import { Link, useParams } from "react-router-dom";
import { Btn } from "@/Components/brand/Brand";
import { verifiedEvents, formatDate, upcomingEvents } from "@/data/events";
import { ALL_DOMAINS, CHAPTER } from "@/data/site";
import { downloadIcs } from "@/lib/ics";
import { cld } from "@/lib/img";
import { useReveal } from "@/lib/hooks";
import NotFound from "./NotFound";
import "./events.css";

/**
 * One event: the facts from its official page, then recap, speakers and photos when the
 * chapter has added them to data/events.js. Sections without content are not rendered.
 */
export default function EventDetail() {
    const { eventId } = useParams();
    const ref = useReveal();
    const list = verifiedEvents();
    const i = list.findIndex((e) => e.id === eventId);
    if (i < 0) return <NotFound />;
    const e = list[i];
    const upcoming = upcomingEvents().some((u) => u.id === e.id);
    const teams = ALL_DOMAINS.filter((d) => e.domainIds?.includes(d.id));
    const older = list[i - 1], newer = list[i + 1];
    const long = formatDate(e.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" });

    return (
        <article className="page event" ref={ref} style={{ "--key": "var(--green)" }}>
            <div className="wrap">
                <header className="page-hero event__hero">
                    <nav className="crumbs t-mono" aria-label="Breadcrumb">
                        <Link to="/">home</Link><span aria-hidden="true">/</span><Link to="/events">events</Link><span aria-hidden="true">/</span><span aria-current="page">{formatDate(e.date, { month: "short", year: "numeric" }).toLowerCase()}</span>
                    </nav>
                    <p className="event__kicker t-mono"><i />{upcoming ? "Upcoming" : "Past event"} · {e.type}</p>
                    <h1 className="t-display event__title">{e.title}</h1>
                    {e.summary && <p className="t-body-l">{e.summary}</p>}
                </header>

                <div className="event__grid">
                    <dl className="event__facts card reveal">
                        <div><dt>Date</dt><dd><time dateTime={e.date}>{long}</time></dd></div>
                        {e.time && <div><dt>Time</dt><dd>{e.time}</dd></div>}
                        {e.venue && <div><dt>Venue</dt><dd>{e.venue}</dd></div>}
                        {e.rsvps ? <div><dt>RSVPs</dt><dd>{e.rsvps.toLocaleString("en-IN")} on GDG community</dd></div> : null}
                        {e.themes?.length ? <div><dt>Themes</dt><dd className="event__tags">{e.themes.map((t) => <span key={t} className="tag">{t}</span>)}</dd></div> : null}
                        {teams.length ? <div><dt>Teams</dt><dd className="event__tags">{teams.map((d) => <Link key={d.id} to={d.path} className="tag" style={{ "--c": d.color }}><i />{d.shortName}</Link>)}</dd></div> : null}
                    </dl>

                    <aside className="event__cta reveal">
                        {upcoming ? (
                            <>
                                <p className="t-h3">RSVP on the official event page</p>
                                <p className="t-small">RSVPs and reminders are handled by GDG community. Joining the chapter there is free.</p>
                                <div className="event__btns">
                                    <Btn href={e.rsvpUrl || e.url || CHAPTER.communityUrl}>RSVP</Btn>
                                    <Btn variant="secondary" onClick={() => downloadIcs(e)}>Add to calendar</Btn>
                                </div>
                            </>
                        ) : (
                            <>
                                <p className="t-h3">This event has ended</p>
                                <p className="t-small">Follow the chapter on GDG community to hear about the next one first.</p>
                                <div className="event__btns">
                                    <Btn href={CHAPTER.communityUrl}>Follow the chapter</Btn>
                                    {e.url && <Btn href={e.url} variant="secondary">Official event page</Btn>}
                                </div>
                            </>
                        )}
                    </aside>
                </div>

                {e.recap?.length > 0 && (
                    <section className="event__section reveal" aria-labelledby="recap-title">
                        <h2 className="t-h2" id="recap-title">Recap</h2>
                        {e.recap.map((p, k) => <p key={k} className="t-body-l">{p}</p>)}
                    </section>
                )}

                {e.speakers?.length > 0 && (
                    <section className="event__section reveal" aria-labelledby="speakers-title">
                        <h2 className="t-h2" id="speakers-title">Speakers</h2>
                        <ul className="event__speakers">{e.speakers.map((s) => <li key={s.name}><b>{s.name}</b>{s.role && <span className="t-small">{s.role}</span>}</li>)}</ul>
                    </section>
                )}

                {e.photos?.length > 0 && (
                    <section className="event__section reveal" aria-labelledby="photos-title">
                        <h2 className="t-h2" id="photos-title">Photos</h2>
                        <ul className="event__gallery">
                            {e.photos.map((p) => (
                                <li key={p.src}>
                                    <img src={cld(p.src, 900)} srcSet={`${cld(p.src, 600)} 600w, ${cld(p.src, 900)} 900w, ${cld(p.src, 1400)} 1400w`}
                                        sizes="(max-width: 760px) 100vw, 45vw" alt={p.alt} width={p.width} height={p.height} loading="lazy" decoding="async" />
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                <nav className="event__pager" aria-label="More events">
                    {newer ? <Link to={`/events/${newer.id}`} className="event__pg"><span className="t-mono">← Newer</span><b>{newer.title}</b></Link> : <span />}
                    {older ? <Link to={`/events/${older.id}`} className="event__pg event__pg--r"><span className="t-mono">Older →</span><b>{older.title}</b></Link> : <span />}
                </nav>
            </div>
        </article>
    );
}
