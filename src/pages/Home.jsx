import BracketPortal from "@/Components/Hero/BracketPortal";
import FourForces from "@/Components/Home/FourForces";
import AboutChapter from "@/Components/Home/AboutChapter";
import DomainPlayground from "@/Components/Playground/DomainPlayground";
import EventsSection from "@/Components/Home/EventsSection";
import CommitGraph from "@/Components/Home/CommitGraph";
import LanyardWall from "@/Components/People/LanyardWall";
import FindYourTeam from "@/Components/Home/FindYourTeam";
import MintBadge from "@/Components/People/MintBadge";
import FAQ from "@/Components/Home/FAQ";
import Contact from "@/Components/Home/Contact";
import { TeamTicker } from "@/Components/Motion/Motion";
import "@/Components/Home/home.css";

/**
 * The journey from opening bracket to closing bracket:
 * portal → why (forces) → who (about) → what (teams) → proof (events, story)
 * → people → where you fit (quiz) → you (badge) → questions (FAQ) → footer closes the brackets.
 */
export default function Home() {
    return (
        <>
            <BracketPortal />
            <FourForces />
            <AboutChapter />
            <TeamTicker />
            <DomainPlayground />
            <EventsSection />
            <CommitGraph />
            <LanyardWall />
            <FindYourTeam />
            <MintBadge />
            <FAQ />
            <Contact />
        </>
    );
}
