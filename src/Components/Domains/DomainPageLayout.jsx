import React from "react";
import DomainNavigation from "./DomainNavigation.jsx";
import DomainInfo from "./DomainInfo.jsx";
import DomainTeam from "./DomainTeam.jsx";

function DomainPageLayout({
    domains,
    activeDomain,
    basePath,
    categoryName,
}) {
    if (!activeDomain) {
        return (
            <div className="min-h-screen bg-background">
                <div className="flex items-center justify-center min-h-100 text-muted-foreground">
                    <p>Loading domain information...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Secondary Navigation */}
            <DomainNavigation
                domains={domains}
                activeDomainId={activeDomain.id}
                basePath={basePath}
                categoryName={categoryName}
            />

            {/* Domain Content */}
            <div
                className="max-w-7xl mx-auto px-4 lg:px-6 py-8 lg:py-12 animate-in fade-in slide-in-from-bottom-2 duration-300"
                key={activeDomain.id}
            >
                {/* Domain Header Info */}
                <DomainInfo domain={activeDomain} />

                {/* Team Section (Only Leads and Members with ProfileCards) */}
                <DomainTeam
                    team={activeDomain.team}
                    domainColor={activeDomain.color}
                />
            </div>
        </div>
    );
}

export default DomainPageLayout;
