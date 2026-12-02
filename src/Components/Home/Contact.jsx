import { useRef, useState } from "react";
import { CHAPTER, SOCIALS } from "@/data/site";
import { useReveal } from "@/lib/hooks";
import { CodeField } from "@/Components/Motion/Motion";

const SUBJECTS = ["Joining the chapter", "Events and workshops", "Partnerships and sponsorship", "Speaking at an event", "Something else"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v) {
    const e = {};
    if (v.name.trim().length < 2) e.name = "Please tell us your name.";
    if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email so we can reply.";
    if (!v.subject) e.subject = "Pick what it’s about.";
    if (v.message.trim().length < 10) e.message = "Add a little more detail (at least 10 characters).";
    return e;
}

/**
 * Contact. There is no server behind this site, so the form doesn't pretend to send anything:
 * it checks the message, then opens the visitor's own email app with everything filled in,
 * addressed to the chapter. A copy button covers devices without a mail app.
 */
export default function Contact() {
    const ref = useReveal();
    const [v, setV] = useState({ name: "", email: "", subject: "", message: "" });
    const [errors, setErrors] = useState({});
    const [state, setState] = useState("idle"); // idle | opened | copied
    const first = useRef(null);
    const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); if (errors[k]) setErrors({ ...errors, [k]: undefined }); };

    const body = () => `${v.message.trim()}\n\n— ${v.name.trim()} (${v.email.trim()})`;
    const submit = (e) => {
        e.preventDefault();
        const err = validate(v);
        setErrors(err);
        if (Object.keys(err).length) {
            const k = Object.keys(err)[0];
            document.getElementById(`c-${k}`)?.focus();
            return;
        }
        const href = `mailto:${CHAPTER.email}?subject=${encodeURIComponent(`[Website] ${v.subject}`)}&body=${encodeURIComponent(body())}`;
        window.location.href = href;
        setState("opened");
    };
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(`To: ${CHAPTER.email}\nSubject: [Website] ${v.subject}\n\n${body()}`);
            setState("copied");
        } catch { setState("opened"); }
    };
    const field = (k, label, input) => (
        <label className="cf__field" data-error={!!errors[k]}>
            <span>{label}</span>
            {input}
            {errors[k] && <small id={`c-${k}-err`} role="alert">{errors[k]}</small>}
        </label>
    );

    return (
        <section id="contact" className="band contact" ref={ref} data-key="#EA4335" aria-labelledby="contact-title" data-c="Contact">
            <CodeField />
            <div className="wrap contact__grid">
                <div className="contact__intro">
                    <span className="eyebrow t-mono">Contact</span>
                    <h2 className="t-h1 split" id="contact-title">Say hello <span className="contact__br" aria-hidden="true">&lt;/&gt;</span></h2>
                    <p className="t-body-l">Questions about joining, an idea for an event, or want to partner with the chapter? Write to us, or find us on our official channels.</p>
                    <ul className="contact__channels stagger">
                        <li><a href={`mailto:${CHAPTER.email}`}><span className="t-mono">Email</span><b>{CHAPTER.email}</b><i aria-hidden="true">↗</i></a></li>
                        <li><a href={CHAPTER.communityUrl} target="_blank" rel="noreferrer"><span className="t-mono">Events & membership</span><b>GDG community page</b><i aria-hidden="true">↗</i></a></li>
                        {SOCIALS.map((s) => (
                            <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer"><span className="t-mono">{s.label}</span><b>{s.handle}</b><i aria-hidden="true">↗</i></a></li>
                        ))}
                        <li><a href={CHAPTER.mapsUrl} target="_blank" rel="noreferrer"><span className="t-mono">Visit</span><b>{CHAPTER.collegeFull}</b><i aria-hidden="true">↗</i></a></li>
                    </ul>
                </div>

                <form className="cf bracket-frame reveal" onSubmit={submit} noValidate aria-describedby="cf-note">
                    <h3 className="t-h3">Write to the chapter</h3>
                    <p className="t-small" id="cf-note">This opens your email app with the message ready to send to {CHAPTER.email}. Nothing is stored on this site.</p>
                    <div className="cf__row">
                        {field("name", "Name", <input id="c-name" ref={first} value={v.name} onChange={set("name")} autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "c-name-err" : undefined} />)}
                        {field("email", "Your email", <input id="c-email" type="email" value={v.email} onChange={set("email")} autoComplete="email" inputMode="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "c-email-err" : undefined} />)}
                    </div>
                    {field("subject", "What’s it about?", (
                        <div className="cf__subjects" role="radiogroup" aria-label="Subject" id="c-subject" tabIndex={-1}>
                            {SUBJECTS.map((s) => (
                                <button key={s} type="button" role="radio" aria-checked={v.subject === s} className="chip" onClick={() => { setV({ ...v, subject: s }); setErrors({ ...errors, subject: undefined }); }}>{s}</button>
                            ))}
                        </div>
                    ))}
                    {field("message", "Message", <textarea id="c-message" rows={5} value={v.message} onChange={set("message")} aria-invalid={!!errors.message} aria-describedby={errors.message ? "c-message-err" : undefined} />)}
                    <div className="cf__actions">
                        <button type="submit" className="btn"><span className="br">&lt;</span>Open in my email app<span className="br">&gt;</span></button>
                        {state !== "idle" && <button type="button" className="btn btn--ghost" onClick={copy}>Copy message instead</button>}
                    </div>
                    <p className="cf__status" role="status" aria-live="polite">
                        {state === "opened" && <>Your email app should now show the message. Press send there. Nothing opened? Copy the message and email it to <b>{CHAPTER.email}</b>.</>}
                        {state === "copied" && <>Copied. Paste it into any email to <b>{CHAPTER.email}</b>.</>}
                    </p>
                </form>
            </div>
        </section>
    );
}
