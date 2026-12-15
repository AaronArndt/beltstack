import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { HELPDESK_TRADE_BEST_FOR_BY_SLUG, HELPDESK_TRADE_METADATA_BY_SLUG } from "@/lib/data/helpdeskBestFor";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export default function BestHelpdeskForPlumbingPage() {
  return <BestForPageWithStructuredData {...HELPDESK_TRADE_BEST_FOR_BY_SLUG.plumbing} />;
}

export function generateMetadata() {
  return {
    ...HELPDESK_TRADE_METADATA_BY_SLUG.plumbing,
    ...canonicalMetadata("/helpdesk/best-for/plumbing"),
  };
}
