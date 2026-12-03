import { Navigate, useParams } from "react-router-dom";
import DomainPageLayout from "@/Components/Domains/DomainPageLayout";
import { getTechDomainsList, getTechDomainById } from "@/data/domains";
import NotFound from "./NotFound";

/** /teams/tech/:teamParam. The bare /teams/tech goes to the team index; an unknown team is a 404. */
export default function Tech() {
    const { teamParam } = useParams();
    if (!teamParam) return <Navigate to="/teams" replace />;
    const activeDomain = getTechDomainById(teamParam);
    if (!activeDomain) return <NotFound />;
    return <DomainPageLayout domains={getTechDomainsList()} activeDomain={activeDomain} basePath="/teams/tech" categoryName="Tech teams" />;
}
