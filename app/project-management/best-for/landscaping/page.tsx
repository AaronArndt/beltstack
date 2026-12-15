import { buildBestForMetaTitle } from "@/lib/seo/bestForTitles";
import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { LANDSCAPING_PROJECT_MANAGEMENT_BEST_FOR_PAGE_PROPS } from "@/lib/data/projectManagementBestForTrades";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export default function BestProjectManagementForLandscapingPage() {
  return <BestForPageWithStructuredData {...LANDSCAPING_PROJECT_MANAGEMENT_BEST_FOR_PAGE_PROPS} />;
}

export function generateMetadata() {
  return {
    ...canonicalMetadata("/project-management/best-for/landscaping"),
    title: buildBestForMetaTitle("Best Project Management Software for Landscaping Companies (2026)"),
    description:
      "Compare PM software for landscapers: installs, maintenance programs, crews. Asana, ClickUp, Monday.",
  };
}
