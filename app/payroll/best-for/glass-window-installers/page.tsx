import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { GLASS_WINDOW_INSTALLERS_PAGE_PROPS } from "@/lib/data/payrollBestForExtendedServiceTrades2026";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/glass-window-installers");

export default function BestPayrollForGlassWindowInstallersPage() {
  return <BestForPageWithStructuredData {...GLASS_WINDOW_INSTALLERS_PAGE_PROPS} />;
}
