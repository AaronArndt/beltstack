import { buildBestForMetaTitle } from "@/lib/seo/bestForTitles";
import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { HANDYMAN_PROJECT_MANAGEMENT_BEST_FOR_PAGE_PROPS } from "@/lib/data/projectManagementBestForTrades";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export default function BestProjectManagementForHandymanPage() {
  return <BestForPageWithStructuredData {...HANDYMAN_PROJECT_MANAGEMENT_BEST_FOR_PAGE_PROPS} />;
}

export function generateMetadata() {
  return {
    ...canonicalMetadata("/project-management/best-for/handyman"),
    title: buildBestForMetaTitle("Best Project Management Software for Handyman Businesses (2026)"),
    description:
      "Compare lightweight PM tools for handyman businesses: job templates, crews, checklists. Asana, ClickUp, Monday.",
  };
}
