import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { HELPDESK_TRADE_BEST_FOR_BY_SLUG, HELPDESK_TRADE_METADATA_BY_SLUG } from "@/lib/data/helpdeskBestFor";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export default function BestHelpdeskForPestControlPage() {
  return <BestForPageWithStructuredData {...HELPDESK_TRADE_BEST_FOR_BY_SLUG["pest-control"]} />;
}

export function generateMetadata() {
  return {
    ...HELPDESK_TRADE_METADATA_BY_SLUG["pest-control"],
    ...canonicalMetadata("/helpdesk/best-for/pest-control"),
  };
}
