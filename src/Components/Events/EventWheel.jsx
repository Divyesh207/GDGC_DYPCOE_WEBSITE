import { useRef } from "react";
import { Btn } from "@/Components/brand/Brand";
import { ALL_DOMAINS } from "@/data/site";
import { formatDate } from "@/data/events";
import { useScrollSteps } from "@/lib/hooks";

const STEP = 34; // degrees between events on the dial
const domainOf = (e) => ALL_DOMAINS.find((d) => e.domainIds?.includes(d.id));

/**
 * Past events on a half-circle dial. Scrolling turns the dial: each event swings round to the
 * pointer, and its details take over the right side. Click a date to jump to it.
 * Only verified events (with a public source) are shown.
 */
export default function EventWheel({ events }) {
    const dial = useRef(null);
    const n = events.length;
    const { ref, active, goTo } = useScrollSteps(n, {
        onFrame: (p) => {
            dial.current?.querySelectorAll(".wheel__item").forEach((el, k) => {
                const d = k - p, a = Math.min(1, Math.abs(d));
                el.style.setProperty("--d", d.toFixed(4));
                el.style.opacity = String(Math.max(0, 1 - Math.abs(d) * 0.38));
                el.style.setProperty("--s", (1 - a * 0.35).toFixed(3));
            });
        },
    });
    const e = events[Math.min(active, n - 1)];
    const dom = domainOf(e);

    return (
        <div className="wheel" ref={ref} style={{ height: `calc(${n} * 70vh + 100svh)`, "--step": `${STEP}deg` }}>
            <div className="wheel__stage">
                <div className="wheel__dial" ref={dial}>
                    <span className="wheel__arc" aria-hidden="true" />
                    <span className="wheel__arc wheel__arc--fill" aria-hidden="true" />
                    <span className="wheel__pointer" aria-hidden="true" />
                    {events.map((ev, k) => (
                        <button key={ev.id} type="button" className="wheel__item" data-on={k === active} onClick={() => goTo(k)}
                            aria-label={`${ev.title}, ${formatDate(ev.date)}`} aria-current={k === active ? "true" : undefined}>
                            <span className="wheel__chip">
                                <b>{formatDate(ev.date, { day: "2-digit" })}</b>
                                <span className="t-mono">{formatDate(ev.date, { month: "short", year: "2-digit" })}</span>
                            </span>
                        </button>
                    ))}
                    <span className="wheel__count t-mono" aria-hidden="true">{String(active + 1).padStart(2, "0")}<small>/{String(n).padStart(2, "0")}</small></span>
                </div>

                <article className="wheel__info" key={e.id} aria-live="polite">
                    <p className="t-mono wheel__kicker">Past event · {e.type}{dom ? ` · ${dom.shortName}` : ""}</p>
                    <h3 className="wheel__title">{e.title}</h3>
                    <dl className="wheel__meta">
                        <div><dt className="t-mono">Date</dt><dd>{formatDate(e.date)}</dd></div>
                        {e.venue && <div><dt className="t-mono">Venue</dt><dd>{e.venue}</dd></div>}
                        {e.rsvps ? <div><dt className="t-mono">RSVPs</dt><dd>{e.rsvps.toLocaleString("en-IN")}</dd></div> : null}
                    </dl>
                    {e.summary && <p className="t-body-l wheel__summary">{e.summary}</p>}
                    {e.url && <Btn href={e.url} variant="secondary" size="sm">Event page ↗</Btn>}
                    <span className="wheel__hint t-mono" aria-hidden="true">{active < n - 1 ? "keep scrolling ↓" : "that’s every published event"}</span>
                </article>
            </div>
        </div>
    );
}
