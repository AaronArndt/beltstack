import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { buildBestForMetaTitle } from "@/lib/seo/bestForTitles";
import { ECOMMERCE_PAGE_PROPS } from "@/lib/data/helpdeskBestFor";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export default function BestHelpdeskForEcommercePage() {
  return <BestForPageWithStructuredData {...ECOMMERCE_PAGE_PROPS} />;
}

export function generateMetadata() {
  return {
    ...canonicalMetadata("/helpdesk/best-for/ecommerce"),
    title: buildBestForMetaTitle("Best Helpdesk Software for Ecommerce (2026)"),
    description:
      "Helpdesk for ecommerce: Gorgias, Zendesk, Freshdesk. Order context, store integrations, and high message volume support.",
  };
}
