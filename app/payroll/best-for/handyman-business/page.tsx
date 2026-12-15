import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { HANDYMAN_BUSINESS_PAGE_PROPS } from "@/lib/data/payrollBestForHandymanBusiness";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/handyman-business");

export default function BestPayrollForHandymanBusinessPage() {
  return <BestForPageWithStructuredData {...HANDYMAN_BUSINESS_PAGE_PROPS} />;
}
