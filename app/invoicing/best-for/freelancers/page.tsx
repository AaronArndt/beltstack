import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { buildBestForMetaTitle } from "@/lib/seo/bestForTitles";
import { FREELANCERS_PAGE_PROPS } from "@/lib/data/invoicingBestForFreelancers";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export default function BestInvoicingForFreelancersPage() {
  return <BestForPageWithStructuredData {...FREELANCERS_PAGE_PROPS} />;
}

export function generateMetadata() {
  return {
    ...canonicalMetadata("/invoicing/best-for/freelancers"),
    title: buildBestForMetaTitle("Best Invoicing Software for Freelancers (2026)"),
    description:
      "Compare the best invoicing software for freelancers: FreshBooks, Bonsai, Wave, Zoho Invoice. Recurring invoices, online payments, and simple reporting.",
  };
}
