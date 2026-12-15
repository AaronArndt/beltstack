import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { HELPDESK_TRADE_BEST_FOR_BY_SLUG, HELPDESK_TRADE_METADATA_BY_SLUG } from "@/lib/data/helpdeskBestFor";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export default function BestHelpdeskForJunkRemovalPage() {
  return <BestForPageWithStructuredData {...HELPDESK_TRADE_BEST_FOR_BY_SLUG["junk-removal"]} />;
}

export function generateMetadata() {
  return {
    ...HELPDESK_TRADE_METADATA_BY_SLUG["junk-removal"],
    ...canonicalMetadata("/helpdesk/best-for/junk-removal"),
  };
}
