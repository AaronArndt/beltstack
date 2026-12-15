import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { HELPDESK_TRADE_BEST_FOR_BY_SLUG, HELPDESK_TRADE_METADATA_BY_SLUG } from "@/lib/data/helpdeskBestFor";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export default function BestHelpdeskForCleaningFranchisesPage() {
  return <BestForPageWithStructuredData {...HELPDESK_TRADE_BEST_FOR_BY_SLUG["cleaning-franchises"]} />;
}

export function generateMetadata() {
  return {
    ...HELPDESK_TRADE_METADATA_BY_SLUG["cleaning-franchises"],
    ...canonicalMetadata("/helpdesk/best-for/cleaning-franchises"),
  };
}
