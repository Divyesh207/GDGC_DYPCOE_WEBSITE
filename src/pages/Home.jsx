import BracketPortal from "@/Components/Hero/BracketPortal";
import FourForces from "@/Components/Home/FourForces";
import AboutChapter from "@/Components/Home/AboutChapter";
import DomainPlayground from "@/Components/Playground/DomainPlayground";
import EventsSection from "@/Components/Home/EventsSection";
import LanyardWall from "@/Components/People/LanyardWall";
import MintBadge from "@/Components/People/MintBadge";
import FAQ from "@/Components/Home/FAQ";
import Contact from "@/Components/Home/Contact";
import "@/Components/Home/home.css";

/**
 * The journey from opening bracket to closing bracket, one purpose per section:
 * portal (who we are, in one line) → why (forces) → proof (about, in numbers) → what (teams)
 * → when (events) → who (people) → you (member ID) → questions (FAQ) → contact; the footer closes the brackets.
 * The chapter story lives on /about and the team quiz on /teams.
 */
export default function Home() {
    return (
        <>
            <BracketPortal />
            <FourForces />
            <AboutChapter />
            <DomainPlayground />
            <EventsSection />
            <LanyardWall />
            <MintBadge />
            <FAQ />
            <Contact />
        </>
    );
}
