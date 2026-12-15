import { buildBestForMetaTitle } from "@/lib/seo/bestForTitles";
import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { POOL_SERVICE_SCHEDULING_BEST_FOR_PAGE_PROPS } from "@/lib/data/schedulingBestForTrades";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export default function BestSchedulingForPoolServicePage() {
  return <BestForPageWithStructuredData {...POOL_SERVICE_SCHEDULING_BEST_FOR_PAGE_PROPS} />;
}

export function generateMetadata() {
  return {
    ...canonicalMetadata("/scheduling/best-for/pool-service"),
    title: buildBestForMetaTitle("Best Scheduling Software for Pool Service Companies (2026)"),
    description:
      "Compare scheduling tools for pool maintenance: weekly routes, open/close packages, reminders. Setmore, Acuity Scheduling, Square Appointments.",
  };
}
