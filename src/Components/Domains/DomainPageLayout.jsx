import React, { useEffect } from "react";
import DomainNavigation from "./DomainNavigation.jsx";
import TeamPage from "@/Components/Teams/TeamPage";
import { ALL_DOMAINS } from "@/data/site";

function DomainPageLayout({ domains, activeDomain, basePath, categoryName }) {
    useEffect(() => {
        // Remember that a team page was visited (used by the chapter's small easter-egg hunt).
        try { sessionStorage.setItem("gdgc-visited-team", "1"); } catch { /* storage unavailable */ }
    }, []);

    if (!activeDomain) {
        return (
            <div className="min-h-screen bg-background pt-[64px]">
                <div className="flex items-center justify-center min-h-100 text-muted-foreground">
                    <p>Loading team…</p>
                </div>
            </div>
        );
    }

    const domain = ALL_DOMAINS.find((d) => d.id === activeDomain.id) || activeDomain;
    return (
        <div className="min-h-screen bg-background pt-[64px]">
            <DomainNavigation domains={domains} activeDomainId={activeDomain.id} basePath={basePath} categoryName={categoryName} />
            <TeamPage key={domain.id} domain={domain} />
        </div>
    );
}

export default DomainPageLayout;
