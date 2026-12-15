"use client";
import { BreadcrumbListJsonLd } from "@/components/BreadcrumbListJsonLd";

import Link from "next/link";
import { useState } from "react";
import { Footer } from "@/components/Footer";
import { BestOfUseCaseEditorialSection } from "@/components/best-of/BestOfUseCaseEditorialSection";
import { RoundupTopPicksSummary } from "@/components/best-of/RoundupTopPicksSummary";
import { RoundupSoftwarePicksSection } from "@/components/best-of/RoundupSoftwarePicksSection";
import { SoftwareMoreOptionCard } from "@/components/software-picks/SoftwareMoreOptionCard";
import { RoundupHubLinksBlurb } from "@/components/best-of/RoundupHubLinksBlurb";
import { RoundupHowWeChoseSection } from "@/components/best-of/RoundupHowWeChoseSection";
import { FaqAccordionItem } from "@/components/faq/FaqAccordionItem";
import {
  TOP_PICKS,
  COMPARISON_TABLE_ROWS,
  USE_CASE_LINKS,
  RELATED_COMPARISONS,
  FAQ_ITEMS,
  MORE_INVOICING_OPTIONS,
} from "@/lib/data/invoicingBestInvoicingSoftware";
import { resolveBestOfUseCaseEditorials } from "@/lib/bestOf/resolveBestOfUseCaseEditorials";
import { getSoftwarePickCategoryRoutes } from "@/lib/data/softwarePickCards";
import { overlayVerifiedStartingPrice } from "@/lib/data/verifiedStartingPrices";

import { TrustIndicatorMark } from "@/components/trust/TrustIndicatorMark";
import { trustIndicatorAffiliateButtonClass, trustIndicatorListClass } from "@/lib/design-tokens";

// ——— Design tokens (match payroll/accounting roundup) ———
const invoicingPickRoutes = getSoftwarePickCategoryRoutes("invoicing");

const btnPrimary =
  "rounded-md bg-emerald px-5 py-2.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-emerald-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo focus-visible:ring-offset-2";
const btnSecondary =
  "rounded-md border border-emerald bg-white px-5 py-2.5 text-base font-bold text-emerald transition-colors hover:bg-sage-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo focus-visible:ring-offset-2";
const linkGreen =
  "font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo focus-visible:ring-offset-2 rounded";

function SectionTitle({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="mb-4 sm:mb-5">
      <h2 className="text-brand text-2xl font-bold sm:text-3xl">{children}</h2>
      <div className="mt-2 h-[2px] w-14 bg-terracotta" aria-hidden />
      {sub && <p className="mt-1 text-muted-foreground text-sm sm:text-base">{sub}</p>}
    </div>
  );
}

export default function BestInvoicingSoftwarePage() {
  const useCaseEditorialItems = resolveBestOfUseCaseEditorials("invoicing software", USE_CASE_LINKS);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [affiliateOpen, setAffiliateOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* ——— 1) Hero ——— */}
        <section className="bg-background">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
            <BreadcrumbListJsonLd items={[
              { label: "Home", href: "/" },
              { label: "Invoicing", href: "/invoicing" },
              { label: "Best Invoicing Software" },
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
                  <Link href="/invoicing" className="text-gray-500 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                    Invoicing
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li className="text-gray-700 font-medium" aria-current="page">
                  Best Invoicing Software
                </li>
              </ol>
            </nav>
            <h1 className="text-brand text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Best Invoicing Software (2026)
            </h1>
            <p className="mt-3 text-muted-foreground text-base leading-relaxed max-w-3xl">
              If cash flow depends on timely billing, the best invoicing software should speed up invoice creation, automate reminders, and make payment collection easier for your team.
            </p>
            <p className="mt-2 text-muted-foreground text-base leading-relaxed max-w-3xl">
              We compared billing workflows, payment options, automation, pricing, and reporting so the Key Takeaways shortlist can guide a confident purchase decision.
            </p>
            <RoundupHubLinksBlurb categoryPath="/invoicing" categoryLabel="invoicing software" />
            <div className={`mt-4 ${trustIndicatorListClass}`}>
              <span className="flex items-center gap-2">
                <TrustIndicatorMark />
                Updated for 2026
              </span>
              <button
                type="button"
                onClick={() => setAffiliateOpen(true)}
                className={trustIndicatorAffiliateButtonClass}
              >
                <TrustIndicatorMark />
                Affiliate disclosure
              </button>
            </div>
          </div>
        </section>

        {/* ——— 2) Best invoicing software picks (main picks in detail) ——— */}
        <RoundupTopPicksSummary picks={TOP_PICKS} routes={invoicingPickRoutes} />

        <section id="best-invoicing-picks" className="scroll-mt-section border-b border-stone-200/80 bg-white py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Why we picked each platform and who it fits.">
              Best Invoicing Software Picks
            </SectionTitle>
            <RoundupSoftwarePicksSection picks={TOP_PICKS} routes={invoicingPickRoutes} />
          </div>
        </section>

        {/* ——— 3) Comparison Table ——— */}
        <section id="comparison-table" className="scroll-mt-section border-b border-stone-200/80 bg-background py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Side-by-side at a glance.">
              Compare invoicing software
            </SectionTitle>
            <div className="mt-4 overflow-x-auto rounded-md border border-slate-200 bg-white shadow-sm">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="px-4 py-3 font-bold text-brand">Software</th>
                    <th className="px-4 py-3 font-bold text-brand">Best for</th>
                    <th className="px-4 py-3 font-bold text-brand">Starting price</th>
                    <th className="px-4 py-3 font-bold text-brand">Standout feature</th>
                    <th className="px-4 py-3 font-bold text-brand">Review</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_TABLE_ROWS.map((row) => (
                    <tr key={row.slug} className="border-b border-slate-100 last:border-0 transition-colors hover:bg-slate-50/80">
                      <td className="px-4 py-4 font-semibold text-brand">
                        <div className="flex items-center gap-2">
                          {row.logoSrc != null && (
                            <img src={row.logoSrc} alt="" className="h-8 w-auto max-w-[80px] object-contain" />
                          )}
                          {row.name}
                        </div>
                      </td>
                      <td className="px-4 py-4 text-muted-foreground">{row.bestFor}</td>
                      <td className="px-4 py-4 text-muted-foreground">
                        {overlayVerifiedStartingPrice(row.slug, row.startingPrice, "invoicing")}
                      </td>
                      <td className="px-4 py-4 text-muted-foreground">{row.standoutFeature}</td>
                      <td className="px-4 py-4">
                        <Link href={row.reviewHref} className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                          Read review
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ——— More invoicing software options ——— */}
        {MORE_INVOICING_OPTIONS.length > 0 && (
          <section id="more-options" className="scroll-mt-section border-b border-stone-200/80 bg-white py-8 sm:py-11">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <SectionTitle sub="Additional invoicing tools worth considering.">
                More invoicing software options
              </SectionTitle>
              <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {MORE_INVOICING_OPTIONS.map((opt) => (
                  <SoftwareMoreOptionCard
                    key={opt.slug}
                    logoSrc={opt.logoSrc}
                    name={opt.name}
                    description={opt.description}
                    reviewHref={opt.reviewHref}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ——— How to choose invoicing software ——— */}
        <section id="how-to-choose" className="scroll-mt-section border-b border-stone-200/80 bg-background py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="What to look for when you compare options.">
              How to choose invoicing software
            </SectionTitle>
            <div className="mt-4 space-y-4 text-muted-foreground text-sm leading-relaxed">
              <div>
                <h3 className="font-bold text-brand text-base">Freelancer vs team workflows</h3>
                <p className="mt-1">
                  Solo pros often need simple invoicing and time tracking; teams may need approval flows, client portals, and project billing. Match the tool to your size and how you bill. See our{" "}
                  <Link href="/invoicing/guides/best-invoicing-software-for-freelancers" className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">best invoicing software for freelancers</Link> guide.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-brand text-base">Recurring invoices</h3>
                <p className="mt-1">
                  Retainers and subscriptions need recurring invoices that send automatically. Most tools support this; compare how easy it is to set up and whether you can customize frequency and amounts.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-brand text-base">Estimates and proposals</h3>
                <p className="mt-1">
                  Many tools let you create estimates or proposals and convert them to invoices with one click. Helpful for project-based work and agencies. Check that the workflow fits how you sell.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-brand text-base">Online payments</h3>
                <p className="mt-1">
                  Accept card and ACH via payment links or embedded buttons. Compare processing fees and supported methods. Some tools use built-in processing; others integrate with Stripe or PayPal. See our{" "}
                  <Link href="/invoicing/guides/how-invoicing-software-works" className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">how invoicing software works</Link> guide for an overview.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-brand text-base">Invoice customization</h3>
                <p className="mt-1">
                  Your brand, payment terms, and line items should be easy to customize. Look for professional templates and the ability to add your logo and fields. Client-facing quality matters.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-brand text-base">Accounting integrations</h3>
                <p className="mt-1">
                  If you use QuickBooks, Xero, or other books, check that your invoicing tool syncs so paid invoices flow into your accounts. Or choose full accounting software with built-in invoicing. Our{" "}
                  <Link href="/invoicing/guides/invoicing-software-vs-accounting-software" className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">invoicing software vs accounting software</Link> guide explains the trade-offs.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-brand text-base">Reporting and price</h3>
                <p className="mt-1">
                  Basic reporting (aged receivables, revenue by period) helps you stay on top of cash flow. Compare total cost for your expected volume—some tools are free or low-cost for light use; others charge per invoice or user.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ——— Best invoicing software by use case ——— */}
        <BestOfUseCaseEditorialSection
          headingCategoryLabel="invoicing software"
          sectionSub="Find invoicing software that fits your situation."
          items={useCaseEditorialItems}
        />

        {/* ——— Related comparisons ——— */}
        <RoundupHowWeChoseSection
          categoryLabel="invoicing software"
          compareHref="/invoicing/compare"
          guidesHref="/invoicing/guides"
          includePricingStudyLink
        />

        <section id="related-comparisons" className="scroll-mt-section border-b border-stone-200/80 bg-white py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Head-to-head comparisons to narrow your choice.">
              Related comparisons
            </SectionTitle>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed max-w-3xl">
              <Link href="/invoicing/compare" className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                View invoicing comparisons
              </Link>
              {" "}to compare platforms side-by-side, or jump to a specific comparison below. For guides on how invoicing software works, freelancer picks, and invoicing vs accounting, see our{" "}
              <Link href="/invoicing/guides" className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                invoicing guides
              </Link>.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {RELATED_COMPARISONS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex shrink-0 items-center justify-center rounded-full border border-stone-200 bg-white px-4 py-2.5 text-sm font-semibold text-brand transition-all hover:border-brand hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo focus-visible:ring-offset-2"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ——— FAQ ——— */}
        <section id="faqs" className="scroll-mt-section border-b border-stone-200/80 bg-background py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Quick answers to common questions.">
              Best invoicing software FAQs
            </SectionTitle>
            <div className="mt-4 rounded-lg border border-stone-200 bg-white shadow-sm overflow-hidden">
              {FAQ_ITEMS.map((item, i) => (
                <FaqAccordionItem
                  key={i}
                  question={item.q}
                  answer={item.a}
                  isOpen={openFaqIndex === i}
                  onToggle={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
                  isFirst={i === 0}
                  isLast={i === FAQ_ITEMS.length - 1}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Affiliate modal */}
      {affiliateOpen && (
        <>
          <div className="fixed inset-0 z-50 bg-brand/60" aria-hidden onClick={() => setAffiliateOpen(false)} />
          <div
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg border border-stone-200 bg-white p-6 shadow-lg"
            role="dialog"
            aria-labelledby="best-invoicing-affiliate-title"
            aria-modal="true"
          >
            <h3 id="best-invoicing-affiliate-title" className="text-brand text-lg font-bold">
              Affiliate disclosure
            </h3>
            <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
              BeltStack may earn a commission when you purchase through links on our site. Affiliate relationships do not determine our ratings, rankings, or recommendations.
            </p>
            <button type="button" onClick={() => setAffiliateOpen(false)} className={`mt-4 ${btnPrimary}`}>
              Got it
            </button>
          </div>
        </>
      )}
    </div>
  );
}
