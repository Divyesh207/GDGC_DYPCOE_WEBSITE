import { SectionHead } from "@/Components/brand/Brand";
import { CHAPTER, NONTECH_DOMAINS, SOCIALS } from "@/data/site";
import { useReveal } from "@/lib/hooks";

const ITEMS = [
    ["What is GDG on Campus?",
        "Google Developer Groups on Campus are university-based communities for students interested in Google developer technologies. Students learn from each other through workshops and events, and build solutions for local organisations and communities."],
    ["Who can join GDGC DYPCOE?",
        "Any student who wants to grow as a developer, designer or organiser. Students from every branch and year are welcome."],
    ["Do I need to know how to code?",
        `No. ${NONTECH_DOMAINS.length} of our eleven teams (design, media, documentation, management and PR) are non-technical, and our events are open to every level.`],
    ["Is it free?",
        "Yes. Becoming a member on the GDG community page is free, and our events are listed there with free registration unless an event says otherwise."],
    ["How do I become a member?",
        "Open our GDG community page and click “Join us”. You’ll get updates about new events, and you can RSVP to them from there."],
    ["How do I join one of the core teams?",
        "Team recruitment is announced at our events and on our social channels. Follow us and keep an eye on the community page."],
    ["Why do your social accounts say GDSC?",
        "Until 2024 the programme was called Google Developer Student Clubs (GDSC). It is now GDG on Campus; some of our older handles still use the old name."],
];

export default function FAQ() {
    const ref = useReveal();
    return (
        <section id="faq" className="band band--tint" ref={ref} data-key="#4285F4" aria-labelledby="faq-title" data-c="FAQ">
            <div className="wrap faq">
                <SectionHead eyebrow="Questions" title="Frequently asked questions" id="faq-title" />
                <div className="faq__list reveal">
                    {ITEMS.map(([q, a]) => (
                        <details key={q}>
                            <summary>{q}<span aria-hidden="true">+</span></summary>
                            <p>{a}</p>
                        </details>
                    ))}
                </div>
                <p className="t-small reveal">
                    Still have a question? Message us on <a href={SOCIALS[0].url} target="_blank" rel="noreferrer">Instagram</a> or ask at the next event on our <a href={CHAPTER.communityUrl} target="_blank" rel="noreferrer">GDG community page</a>.
                </p>
            </div>
        </section>
    );
}
