import React from "react";

function DomainInfo({ domain }) {
    if (!domain) return null;

    return (
        <section className="mb-12">
            {/* Domain Header Card */}
            <div className="p-6 md:p-8 rounded-3xl bg-card border border-border shadow-sm flex flex-col md:flex-row items-start md:items-center gap-6">
                <div
                    className="shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center text-3xl md:text-4xl shadow-inner"
                    style={{ backgroundColor: `${domain.color}20` }}
                >
                    {domain.icon && (
                        <domain.icon className="w-8 h-8 md:w-10 md:h-10" style={{ color: domain.color }} />
                    )}
                </div>
                <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                        <span
                            className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white"
                            style={{ backgroundColor: domain.color }}
                        >
                            {domain.shortName || "Domain"}
                        </span>
                    </div>
                    <h1 className="text-2xl md:text-4xl font-extrabold text-foreground mb-3 tracking-tight">
                        {domain.name}
                    </h1>
                    <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl">
                        {domain.description}
                    </p>
                </div>
            </div>
        </section>
    );
}

export default DomainInfo;
