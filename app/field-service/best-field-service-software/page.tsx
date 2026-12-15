"use client";
import { BreadcrumbListJsonLd } from "@/components/BreadcrumbListJsonLd";

import Link from "next/link";
import { useState } from "react";
import { Footer } from "@/components/Footer";
import { BestOfUseCaseEditorialSection } from "@/components/best-of/BestOfUseCaseEditorialSection";
import { RoundupTopPicksSummary } from "@/components/best-of/RoundupTopPicksSummary";
import { RoundupSoftwarePicksSection } from "@/components/best-of/RoundupSoftwarePicksSection";
import { RoundupHubLinksBlurb } from "@/components/best-of/RoundupHubLinksBlurb";
import { RoundupHowWeChoseSection } from "@/components/best-of/RoundupHowWeChoseSection";
import { FaqAccordionItem } from "@/components/faq/FaqAccordionItem";
import {
  TOP_PICKS,
  COMPARISON_TABLE_ROWS,
  USE_CASE_LINKS,
  RELATED_COMPARISONS,
  FAQ_ITEMS,
} from "@/lib/data/fieldServiceBestSoftware";
import { FIELD_SERVICE_ALTERNATIVES_QUICK_LINKS } from "@/lib/data/fieldServiceHubData";
import { resolveBestOfUseCaseEditorials } from "@/lib/bestOf/resolveBestOfUseCaseEditorials";
import { getSoftwarePickCategoryRoutes } from "@/lib/data/softwarePickCards";
import { overlayVerifiedStartingPrice } from "@/lib/data/verifiedStartingPrices";

import { TrustIndicatorMark } from "@/components/trust/TrustIndicatorMark";
import { trustIndicatorAffiliateButtonClass, trustIndicatorListClass } from "@/lib/design-tokens";

const fieldServicePickRoutes = getSoftwarePickCategoryRoutes("field-service");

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

export default function BestFieldServiceSoftwarePage() {
  const useCaseEditorialItems = resolveBestOfUseCaseEditorials("field service software", USE_CASE_LINKS);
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
              { label: "Field Service", href: "/field-service" },
              { label: "Best Field Service Management Software" },
            ]} />
            <nav aria-label="Breadcrumb" className="mb-4">
              <ol className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
                <li>
                  <Link
                    href="/"
                    className="text-gray-500 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link
                    href="/field-service"
                    className="text-gray-500 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded"
                  >
                    Field Service
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li className="text-brand font-medium" aria-current="page">
                  Best Field Service Management Software
                </li>
              </ol>
            </nav>
            <h1 className="text-brand text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Best Field Service Management Software (2026)
            </h1>
            <p className="mt-3 text-muted-foreground text-base leading-relaxed max-w-3xl">
              If you dispatch field teams, the best field service software should keep scheduling, job details, invoicing, and technician updates aligned across office and crew workflows.
            </p>
            <p className="mt-2 text-muted-foreground text-base leading-relaxed max-w-3xl">
              We compared scheduling controls, mobile usability, invoicing workflows, integrations, and pricing so the Key Takeaways shortlist reflects real operational fit.
            </p>
            <RoundupHubLinksBlurb categoryPath="/field-service" categoryLabel="field service software" />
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

        <RoundupTopPicksSummary picks={TOP_PICKS} routes={fieldServicePickRoutes} />

        {/* ——— 2) Best field service software picks ——— */}
        <section
          id="best-field-service-picks"
          className="scroll-mt-section border-b border-stone-200/80 bg-white py-8 sm:py-11"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Why we picked each platform and who it fits.">
              Best Field Service Management Software Picks
            </SectionTitle>
            <RoundupSoftwarePicksSection picks={TOP_PICKS} routes={fieldServicePickRoutes} />
          </div>
        </section>

        {/* ——— 3) Comparison Table ——— */}
        <section
          id="comparison-table"
          className="scroll-mt-section border-b border-stone-200/80 bg-background py-8 sm:py-11"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Side-by-side at a glance.">
              Compare field service software
            </SectionTitle>
            <div className="mt-4 overflow-x-auto rounded-md border border-slate-200 bg-white shadow-sm">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="px-4 py-3 font-bold text-brand">Tool</th>
                    <th className="px-4 py-3 font-bold text-brand">Best for</th>
                    <th className="px-4 py-3 font-bold text-brand">Starting price</th>
                    <th className="px-4 py-3 font-bold text-brand">Rating</th>
                    <th className="px-4 py-3 font-bold text-brand">Review</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_TABLE_ROWS.map((row) => (
                    <tr
                      key={row.slug}
                      className="border-b border-slate-100 last:border-0 transition-colors hover:bg-slate-50/80"
                    >
                      <td className="px-4 py-4 font-semibold text-brand">
                        <div className="flex items-center gap-2">
                          <img src={row.logoSrc} alt="" className="h-8 w-auto max-w-[80px] object-contain" />
                          {row.name}
                        </div>
                      </td>
                      <td className="px-4 py-4 text-muted-foreground">{row.bestFor}</td>
                      <td className="px-4 py-4 text-muted-foreground">
                        {overlayVerifiedStartingPrice(row.slug, row.startingPrice, "field-service")}
                      </td>
                      <td className="px-4 py-4 font-semibold text-brand">{row.rating}</td>
                      <td className="px-4 py-4">
                        <Link
                          href={row.reviewHref}
                          className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded"
                        >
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

        {/* ——— 4) How to choose field service management software ——— */}
        <section
          id="how-to-choose"
          className="scroll-mt-section border-b border-stone-200/80 bg-white py-8 sm:py-11"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="What to look for when you compare options.">
              How to choose field service management software
            </SectionTitle>
            <div className="mt-4 space-y-4 text-muted-foreground text-sm leading-relaxed">
              <div>
                <h3 className="font-bold text-brand text-base">Scheduling and dispatch</h3>
                <p className="mt-1">
                  Make sure the calendar and dispatch board are easy to read and update. Look for drag-and-drop
                  scheduling, recurring jobs, and route planning so you can keep technicians busy without double‑booking
                  or wasted windshield time.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-brand text-base">Mobile apps for technicians</h3>
                <p className="mt-1">
                  Technicians should be able to see their day, job details, notes, and customer history on their phone,
                  update status, capture photos, and collect signatures. A solid mobile app keeps the office informed
                  without constant calls or texts.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-brand text-base">Invoicing and payments</h3>
                <p className="mt-1">
                  The best FSM tools turn completed jobs into estimates and invoices in a few clicks. Check whether you
                  can send invoices by email or customer portal, accept card payments, and sync with your accounting
                  software so revenue and taxes stay accurate.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-brand text-base">Customer management</h3>
                <p className="mt-1">
                  Look for a clear view of customer and property history—past jobs, equipment, notes, and agreements. That
                  way, any tech can show up prepared, even if they have never been to the property before, and office
                  staff can answer questions quickly.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-brand text-base">Automation and reporting</h3>
                <p className="mt-1">
                  Automations like appointment reminders, follow‑up texts, and triggers that send invoices when jobs are
                  marked complete reduce manual admin. Reporting on revenue, job completion, technician utilization, and
                  marketing performance helps you steer the business, not just react to the schedule.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ——— 5) Best field service software by use case ——— */}
        <BestOfUseCaseEditorialSection
          headingCategoryLabel="field service software"
          sectionSub="Find field service tools that fit your situation."
          items={useCaseEditorialItems}
          sectionClassName="scroll-mt-section border-b border-stone-200/80 bg-background py-8 sm:py-11"
        />

        <RoundupHowWeChoseSection
          categoryLabel="field service software"
          compareHref="/field-service/compare"
          guidesHref="/field-service/guides"
          includePricingStudyLink
        />

        {/* ——— 6) Related comparisons ——— */}
        <section
          id="related-comparisons"
          className="scroll-mt-section border-b border-stone-200/80 bg-white py-8 sm:py-11"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Head-to-head comparisons to narrow your choice.">
              Related comparisons
            </SectionTitle>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed max-w-3xl">
              <Link
                href="/field-service/compare"
                className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded"
              >
                View field service comparisons
              </Link>{" "}
              to compare platforms side by side, or jump to a specific comparison below. For field service guides and
              buying advice, see our{" "}
              <Link
                href="/field-service/guides"
                className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded"
              >
                field service guides
              </Link>
              . Replacing a specific tool? See{" "}
              {FIELD_SERVICE_ALTERNATIVES_QUICK_LINKS.map((item, i) => (
                <span key={item.href}>
                  {i > 0 && (i === FIELD_SERVICE_ALTERNATIVES_QUICK_LINKS.length - 1 ? ", or " : ", ")}
                  <Link
                    href={item.href}
                    className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded"
                  >
                    {item.label} alternatives
                  </Link>
                </span>
              ))}
              .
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

        {/* ——— 7) FAQ ——— */}
        <section id="faqs" className="scroll-mt-section border-b border-stone-200/80 bg-background py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Quick answers to common questions.">
              Best field service management software FAQs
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

      {affiliateOpen && (
        <>
          <div
            className="fixed inset-0 z-50 bg-brand/60"
            aria-hidden
            onClick={() => setAffiliateOpen(false)}
          />
          <div
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg border border-stone-200 bg-white p-6 shadow-lg"
            role="dialog"
            aria-labelledby="best-fsm-affiliate-title"
            aria-modal="true"
          >
            <h3 id="best-fsm-affiliate-title" className="text-brand text-lg font-bold">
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

