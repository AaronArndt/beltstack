import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { buildBestForMetaTitle } from "@/lib/seo/bestForTitles";
import { AGENCIES_PAGE_PROPS } from "@/lib/data/projectManagementBestForAgencies";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export default function BestProjectManagementForAgenciesPage() {
  return <BestForPageWithStructuredData {...AGENCIES_PAGE_PROPS} />;
}

export function generateMetadata() {
  return {
    ...canonicalMetadata("/project-management/best-for/agencies"),
    title: buildBestForMetaTitle("Best Project Management Software for Agencies (2026)"),
    description:
      "Compare the best project management software for agencies: Teamwork, Asana, ClickUp. Client projects, time tracking, and team collaboration.",
  };
}
