/** Small building blocks shared by the team experiences. */
export function Checklist({ items, done, doneText, title = "Challenges" }) {
    return (
        <div className="xp-check" aria-live="polite">
            <p className="xp-label">{title} · {items.filter((i) => i.ok).length}/{items.length}</p>
            <ul>
                {items.map((i) => (
                    <li key={i.id} data-ok={i.ok}><span aria-hidden="true">{i.ok ? "✓" : "○"}</span>{i.label}<span className="sr-only">{i.ok ? " (done)" : " (not yet)"}</span></li>
                ))}
            </ul>
            {done && <p className="xp-done">{doneText}</p>}
        </div>
    );
}

export function Result({ tone = "info", children }) {
    return <div className={`xp-result xp-result--${tone}`} role="status">{children}</div>;
}
