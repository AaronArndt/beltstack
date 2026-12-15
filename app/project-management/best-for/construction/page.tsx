import { buildBestForMetaTitle } from "@/lib/seo/bestForTitles";
import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { CONSTRUCTION_PROJECT_MANAGEMENT_BEST_FOR_PAGE_PROPS } from "@/lib/data/projectManagementBestForTrades";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export default function BestProjectManagementForConstructionPage() {
  return <BestForPageWithStructuredData {...CONSTRUCTION_PROJECT_MANAGEMENT_BEST_FOR_PAGE_PROPS} />;
}

export function generateMetadata() {
  return {
    ...canonicalMetadata("/project-management/best-for/construction"),
    title: buildBestForMetaTitle("Best Project Management Software for Construction Companies (2026)"),
    description:
      "Compare project management tools for construction: site tasks, subs, inspections. Asana, ClickUp, Monday.",
  };
}
