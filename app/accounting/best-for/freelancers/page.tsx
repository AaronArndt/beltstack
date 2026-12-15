import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { FREELANCERS_PAGE_PROPS } from "@/lib/data/accountingBestForFreelancers";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/accounting/best-for/freelancers");

export default function BestAccountingForFreelancersPage() {
  return <BestForPageWithStructuredData {...FREELANCERS_PAGE_PROPS} />;
}
