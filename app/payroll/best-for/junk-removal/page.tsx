import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { JUNK_REMOVAL_PAGE_PROPS } from "@/lib/data/payrollBestForJunkRemoval";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/junk-removal");

export default function BestPayrollForJunkRemovalPage() {
  return <BestForPageWithStructuredData {...JUNK_REMOVAL_PAGE_PROPS} />;
}
