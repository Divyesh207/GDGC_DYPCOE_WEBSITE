import { useState } from "react";
import { Link } from "react-router-dom";
import { Btn, SectionHead } from "@/Components/brand/Brand";
import { useFragments } from "@/Components/Fragments/context";
import { QUIZ, recommendTeams } from "@/data/quiz";
import { ALL_DOMAINS, CHAPTER } from "@/data/site";
import { TEAM_CONTENT } from "@/data/teams";
import { useReveal } from "@/lib/hooks";

/** Three quick questions → a suggested team (and a runner-up), with links to try it. */
export default function FindYourTeam() {
    const ref = useReveal();
    const { find } = useFragments();
    const [answers, setAnswers] = useState([]);
    const step = answers.length;
    const done = step >= QUIZ.length;
    const picks = done ? recommendTeams(answers).slice(0, 2).map((id) => ALL_DOMAINS.find((d) => d.id === id)) : [];

    const choose = (i) => {
        const next = [...answers, i];
        setAnswers(next);
        if (next.length >= QUIZ.length) find("green");
    };

    return (
        <section id="find-your-team" className="band" ref={ref} data-key="#34A853" aria-labelledby="fyt-title" data-c="FindYourTeam">
            <div className="wrap fyt" style={{ "--key": "var(--green)" }}>
                <SectionHead eyebrow="Not sure where you fit?" title="Find your team in three questions" id="fyt-title">
                    Answer three quick questions and we’ll suggest the team that suits you best. There are no wrong answers.
                </SectionHead>
                <div className="fyt__card bracket-frame reveal">
                    {!done ? (
                        <>
                            <div className="fyt__progress" aria-label={`Question ${step + 1} of ${QUIZ.length}`}>
                                {QUIZ.map((_, i) => <i key={i} data-on={i <= step} />)}
                                <span className="t-mono">{step + 1}/{QUIZ.length}</span>
                            </div>
                            <h3 className="t-h2">{QUIZ[step].q}</h3>
                            <div className="fyt__options">
                                {QUIZ[step].options.map((o, i) => (
                                    <button key={o.label} type="button" onClick={() => choose(i)}>{o.label}<span aria-hidden="true">→</span></button>
                                ))}
                            </div>
                            {step > 0 && <button type="button" className="btn btn--ghost btn--sm" onClick={() => setAnswers(answers.slice(0, -1))}>← Back</button>}
                        </>
                    ) : (
                        <div className="fyt__result">
                            <p className="t-mono">Your best match</p>
                            {picks[0] && (
                                <div className="fyt__match" style={{ "--c": picks[0].color }}>
                                    <h3 className="t-h1">{picks[0].name}</h3>
                                    <p className="t-body-l">{TEAM_CONTENT[picks[0].id].tagline} {TEAM_CONTENT[picks[0].id].intro}</p>
                                    <div className="fyt__ctas">
                                        <Btn to={picks[0].path}>Try the {picks[0].shortName} activity</Btn>
                                        <Btn href={CHAPTER.communityUrl} variant="secondary">Become a GDGC member</Btn>
                                    </div>
                                </div>
                            )}
                            {picks[1] && <p className="t-small">Also a good fit: <Link to={picks[1].path}>{picks[1].name}</Link>.</p>}
                            <button type="button" className="btn btn--ghost btn--sm" onClick={() => setAnswers([])}>Start again</button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
