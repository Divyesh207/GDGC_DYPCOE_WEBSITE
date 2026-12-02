import React from "react";
import ProfileCard from "@/Components/ProfileCard/ProfileCard";
import { Users, Crown } from "lucide-react";
import { isRealLink, isRealName } from "@/data/site";

const real = (people) => people.filter((p) => isRealName(p?.name)).map((p) => ({ ...p, linkedin: isRealLink(p.linkedin) ? p.linkedin : undefined, github: isRealLink(p.github) ? p.github : undefined }));

function DomainTeam({ team, domainColor = "#4285F4" }) {
  if (!team) {
    return (
      <section className="mb-12">
        <h2 className="flex items-center gap-2 text-2xl font-bold mb-6">
          <Users className="w-7 h-7" style={{ color: domainColor }} />
          Our Team
        </h2>
        <div className="bg-secondary rounded-2xl p-8 text-center text-muted-foreground">
          Team information coming soon!
        </div>
      </section>
    );
  }

  // Extract leads (support leads array or lead/coLead objects)
  const leads = real(team.leads
    ? team.leads
    : [
        ...(team.lead ? (Array.isArray(team.lead) ? team.lead : [team.lead]) : []),
        ...(team.coLead ? (Array.isArray(team.coLead) ? team.coLead : [team.coLead]) : [])
      ]);

  const members = real(team.members || []);

  if (!leads.length && !members.length) {
    return (
      <section className="mb-12">
        <div className="bg-secondary rounded-2xl p-8 text-center text-muted-foreground border border-dashed border-border">
          The team roster is being finalised and will appear here once confirmed.
        </div>
      </section>
    );
  }

  return (
    <section className="mb-16">
      {/* Leads Section */}
      {leads.length > 0 && (
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-8 pb-3 border-b border-border">
            <span
              className="p-2 rounded-xl"
              style={{ backgroundColor: `${domainColor}20`, color: domainColor }}
            >
              <Crown className="w-6 h-6" />
            </span>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-foreground">
                {leads.length > 1 ? "Domain Leads" : "Domain Lead"}
              </h2>
              <p className="text-sm text-muted-foreground">
                Guiding and mentoring the team
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-8 lg:gap-10">
            {leads.map((person, index) => (
              <ProfileCard
                key={index}
                name={person.name}
                title={person.role || "Domain Lead"}
                avatarUrl={person.avatar}
                linkedin={person.linkedin}
                github={person.github}
                domainColor={domainColor}
                theme="gdgc"
              />
            ))}
          </div>
        </div>
      )}

      {/* Members Section */}
      {members.length > 0 && (
        <div>
          <div className="flex items-center gap-3 mb-8 pb-3 border-b border-border">
            <span
              className="p-2 rounded-xl"
              style={{ backgroundColor: `${domainColor}20`, color: domainColor }}
            >
              <Users className="w-6 h-6" />
            </span>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-foreground">
                Team Members
              </h2>
              <p className="text-sm text-muted-foreground">
                Core contributors and innovators
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-8 lg:gap-10">
            {members.map((person, index) => (
              <ProfileCard
                key={index}
                name={person.name}
                title={person.role || "Core Member"}
                avatarUrl={person.avatar}
                linkedin={person.linkedin}
                github={person.github}
                domainColor={domainColor}
                theme="gdgc"
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default DomainTeam;
