import { notFound } from "next/navigation";

type Props = { params: Promise<{ scenario: string }> };

/**
 * Supported payroll best-for URLs are the static routes in this folder
 * (for example /payroll/best-for/hvac and /payroll/best-for/restaurants).
 * A slug only reaches this dynamic segment when no static page exists.
 */
export default async function PayrollBestForUnsupportedScenario({ params }: Props) {
  await params;
  notFound();
}
