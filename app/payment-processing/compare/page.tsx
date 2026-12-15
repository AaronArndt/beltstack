import Link from "next/link";
import {
  getPaymentProcessingCompareUrlFromSlug,
  getPaymentProcessingComparisonBySlug,
  getPaymentProcessingComparisonSlugs,
} from "@/lib/data/paymentProcessingComparisons";
import { getLogoFromProductMap, productLogoMapFromComparisons } from "@/lib/data/productLogoMapFromComparisons";
import { Footer } from "@/components/Footer";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";
import { BreadcrumbListJsonLd } from "@/components/BreadcrumbListJsonLd";

const PRODUCT_LOGO_BY_SLUG = productLogoMapFromComparisons(getPaymentProcessingComparisonSlugs, getPaymentProcessingComparisonBySlug);

const POPULAR_SLUGS = [
  "stripe-vs-square",
  "authorize-net-vs-stripe",
  "authorize-net-vs-square",
  "square-vs-helcim",
  "stripe-vs-helcim",
  "shopify-payments-vs-square",
  "square-vs-clover",
  "stripe-vs-paypal",
  "square-vs-paypal",
  "helcim-vs-stax",
  "shopify-payments-vs-stripe",
  "shopify-payments-vs-paypal",
  "stripe-vs-clover",
  "helcim-vs-paypal",
  "stripe-vs-stax",
  "square-vs-stax",
  "stax-vs-paypal",
  "authorize-net-vs-helcim",
  "authorize-net-vs-shopify-payments",
  "authorize-net-vs-paypal",
  "authorize-net-vs-clover",
  "authorize-net-vs-stax",
] as const;

function SectionTitle({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="mb-4 sm:mb-5">
      <h2 className="text-brand text-2xl font-bold sm:text-3xl">{children}</h2>
      <div className="mt-2 h-[2px] w-14 bg-terracotta" aria-hidden />
      {sub && <p className="mt-1 text-muted-foreground text-sm sm:text-base">{sub}</p>}
    </div>
  );
}

function groupComparisonsByProduct(slugs: string[]) {
  const byProduct: Record<string, { label: string; slugs: { slug: string; label: string }[] }> = {};
  for (const slug of slugs) {
    const data = getPaymentProcessingComparisonBySlug(slug);
    if (!data) continue;
    const a = data.productA.slug;
    const b = data.productB.slug;
    const labelA = `${data.productA.name} vs ${data.productB.name}`;
    const labelB = `${data.productB.name} vs ${data.productA.name}`;
    if (!byProduct[a]) byProduct[a] = { label: data.productA.name, slugs: [] };
    if (!byProduct[b]) byProduct[b] = { label: data.productB.name, slugs: [] };
    if (!byProduct[a].slugs.some((s) => s.slug === slug)) byProduct[a].slugs.push({ slug, label: labelA });
    if (!byProduct[b].slugs.some((s) => s.slug === slug)) byProduct[b].slugs.push({ slug, label: labelB });
  }
  const order = ["stripe", "square", "paypal-business", "shopify-payments", "helcim", "stax", "clover", "authorize-net"];
  return order.filter((key) => byProduct[key]).map((key) => ({ key, ...byProduct[key] }));
}

export default function PaymentProcessingCompareHubPage() {
  const allSlugs = getPaymentProcessingComparisonSlugs();
  const popularData = POPULAR_SLUGS.flatMap((slug) => {
    const data = getPaymentProcessingComparisonBySlug(slug);
    return data ? [{ slug, data }] : [];
  });
  const bySoftware = groupComparisonsByProduct(allSlugs);

  return (
    <div className="min-h-screen bg-background">
      <main>
        <section className="bg-background">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
            <BreadcrumbListJsonLd items={[
              { label: "Home", href: "/" },
              { label: "Payment Processing", href: "/payment-processing" },
              { label: "Comparisons" },
            ]} />
            <nav aria-label="Breadcrumb" className="mb-4">
              <ol className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/" className="text-gray-500 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                    Home
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href="/payment-processing" className="text-gray-500 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                    Payment Processing
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li className="text-gray-700 font-medium" aria-current="page">
                  Comparisons
                </li>
              </ol>
            </nav>
            <h1 className="text-brand text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Payment Processing Software Comparisons
            </h1>
            <p className="mt-3 text-muted-foreground text-base leading-relaxed max-w-3xl">
              Side-by-side guidance on Stripe, Square, PayPal, Shopify Payments, Helcim, Stax, Clover, and Authorize.net—written for contractors choosing card-present, invoicing, wallet checkout, interchange-plus,
              gateway, and online flows with honest pricing context.
            </p>
            <p className="mt-2 text-muted-foreground text-base leading-relaxed max-w-3xl">
              Start from the{" "}
              <Link href="/payment-processing/best-payment-processing-software" className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                best payment processing software
              </Link>{" "}
              roundup or open{" "}
              <Link href="/payment-processing/best-for" className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                best payment processing by scenario
              </Link>
              . Send invoices and collect balances through our{" "}
              <Link href="/invoicing" className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                invoicing hub
              </Link>
              , run in-person sales on{" "}
              <Link href="/pos" className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                POS software
              </Link>
              , and keep customers in{" "}
              <Link href="/crm" className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                CRM
              </Link>
              . Accept deposits on your site with{" "}
              <Link href="/website-builders" className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                website builders
              </Link>
              ; send billing reminders through{" "}
              <Link href="/email-marketing" className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                email marketing
              </Link>
              .
            </p>
          </div>
        </section>

        <section id="popular-comparisons" className="scroll-mt-section border-b border-stone-200/80 bg-white py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Decision guidance with pricing and scenarios—not spec dumps alone.">Popular Comparisons</SectionTitle>
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {popularData.map(({ slug, data }) => {
                const title = `${data.productA.name} vs ${data.productB.name}`;
                const compareHref = getPaymentProcessingCompareUrlFromSlug(slug);
                const summary = data.summaryParagraph.slice(0, 140).trim() + (data.summaryParagraph.length > 140 ? "…" : "");
                return (
                  <Link
                    key={slug}
                    href={compareHref}
                    className="group flex flex-col rounded-lg border border-stone-200 bg-white p-5 shadow-sm transition-all duration-200 hover:shadow-sm hover:border-stone-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo focus-visible:ring-offset-2"
                  >
                    <div className="flex items-center gap-3">
                      <img src={data.productA.logoSrc} alt="" className="h-10 w-auto max-w-[80px] object-contain object-left" />
                      <span className="text-muted-foreground text-lg font-medium" aria-hidden>
                        vs
                      </span>
                      <img src={data.productB.logoSrc} alt="" className="h-10 w-auto max-w-[80px] object-contain object-left" />
                    </div>
                    <h3 className="mt-3 text-brand text-xl font-bold group-hover:text-indigo">{title}</h3>
                    <p className="mt-1 text-muted-foreground text-sm leading-relaxed line-clamp-3">{summary}</p>
                    <span className="mt-4 inline-block text-sm font-semibold text-indigo group-hover:underline">Compare →</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section id="compare-by-software" className="scroll-mt-section border-b border-stone-200/80 bg-background py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Find every comparison that includes a given platform.">Compare by Software</SectionTitle>
            <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {bySoftware.map(({ key, label, slugs }) => (
                <div key={key} className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <img src={getLogoFromProductMap(PRODUCT_LOGO_BY_SLUG, key)} alt="" className="h-10 w-auto max-w-[80px] object-contain object-left" />
                    <h3 className="text-brand text-lg font-bold">Compare {label}</h3>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {slugs.map(({ slug, label: linkLabel }) => (
                      <li key={slug}>
                        <Link
                          href={getPaymentProcessingCompareUrlFromSlug(slug)}
                          className="text-sm font-medium text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded"
                        >
                          {linkLabel}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how-we-compare" className="scroll-mt-section border-b border-stone-200/80 bg-white py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Consistent criteria across matchups.">How We Compare Payment Processing Software</SectionTitle>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed max-w-3xl">
              We evaluate card-present vs online economics, invoicing and payment-link workflows, hardware realities, and reconciliation with accounting—not abstract enterprise checklists disconnected from
              booked jobs.
            </p>
            <p className="mt-5 text-muted-foreground text-sm leading-relaxed">
              Read our{" "}
              <Link href="/methodology" className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                methodology page
              </Link>{" "}
              or explore{" "}
              <Link href="/payment-processing/guides" className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                payment processing guides
              </Link>
              .
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export const metadata = {
  ...canonicalMetadata("/payment-processing/compare"),
  title: "Payment Processing Software Comparisons (2026)",
  description:
    "Compare Authorize.net vs Stripe, Authorize.net vs Square, Stripe vs Helcim, Square vs Helcim, Shopify Payments vs Square, Clover vs Square, Helcim vs Stax, Stripe vs Square, and more for contractors.",
};
