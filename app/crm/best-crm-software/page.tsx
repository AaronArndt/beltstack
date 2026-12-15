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
  MORE_CRM_OPTIONS,
} from "@/lib/data/crmBestSoftware";
import { resolveBestOfUseCaseEditorials } from "@/lib/bestOf/resolveBestOfUseCaseEditorials";
import { getSoftwarePickCategoryRoutes } from "@/lib/data/softwarePickCards";
import { overlayVerifiedStartingPrice } from "@/lib/data/verifiedStartingPrices";

import { TrustIndicatorMark } from "@/components/trust/TrustIndicatorMark";
import { trustIndicatorAffiliateButtonClass, trustIndicatorListClass } from "@/lib/design-tokens";

const crmPickRoutes = getSoftwarePickCategoryRoutes("crm");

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

export default function BestCrmSoftwarePage() {
  const useCaseEditorialItems = resolveBestOfUseCaseEditorials("CRM software", USE_CASE_LINKS);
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
              { label: "CRM", href: "/crm" },
              { label: "Best CRM Software" },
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
                  <Link href="/crm" className="text-gray-500 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                    CRM
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li className="text-brand font-medium" aria-current="page">
                  Best CRM Software
                </li>
              </ol>
            </nav>
            <h1 className="text-brand text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Best CRM Software (2026)
            </h1>
            <p className="mt-3 text-muted-foreground text-base leading-relaxed max-w-3xl">
              If you manage leads and follow-up, the best CRM software should keep pipeline activity, customer history, and next actions visible from first contact to closed work.
            </p>
            <p className="mt-2 text-muted-foreground text-base leading-relaxed max-w-3xl">
              We compared ease of use, automation, pricing, lead workflow depth, and collaboration features so the Key Takeaways shortlist maps to real buying decisions.
            </p>
            <RoundupHubLinksBlurb categoryPath="/crm" categoryLabel="crm software" />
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

        {/* ——— 2) Best CRM software picks ——— */}
        <RoundupTopPicksSummary picks={TOP_PICKS} routes={crmPickRoutes} />

        <section id="best-crm-picks" className="scroll-mt-section border-b border-stone-200/80 bg-white py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Why we picked each platform and who it fits.">
              Best CRM Software Picks
            </SectionTitle>
            <RoundupSoftwarePicksSection picks={TOP_PICKS} routes={crmPickRoutes} />
          </div>
        </section>

        {/* ——— 3) Comparison Table ——— */}
        <section id="comparison-table" className="scroll-mt-section border-b border-stone-200/80 bg-background py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Side-by-side at a glance.">
              Compare CRM software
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
                    <tr key={row.slug} className="border-b border-slate-100 last:border-0 transition-colors hover:bg-slate-50/80">
                      <td className="px-4 py-4 font-semibold text-brand">
                        <div className="flex items-center gap-2">
                          <img src={row.logoSrc} alt="" className="h-8 w-auto max-w-[80px] object-contain" />
                          {row.name}
                        </div>
                      </td>
                      <td className="px-4 py-4 text-muted-foreground">{row.bestFor}</td>
                      <td className="px-4 py-4 text-muted-foreground">
                        {overlayVerifiedStartingPrice(row.slug, row.startingPrice, "crm")}
                      </td>
                      <td className="px-4 py-4 font-semibold text-brand">{row.rating}</td>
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

        {/* ——— 4) More CRM software options ——— */}
        <section id="more-options" className="scroll-mt-section border-b border-stone-200/80 bg-white py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Additional CRM tools worth considering.">
              More CRM software options
            </SectionTitle>
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {MORE_CRM_OPTIONS.map((opt) => (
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

        {/* ——— 5) How to choose CRM software ——— */}
        <section id="how-to-choose" className="scroll-mt-section border-b border-stone-200/80 bg-background py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="What to look for when you compare options.">
              How to choose CRM software
            </SectionTitle>
            <div className="mt-4 space-y-4 text-muted-foreground text-sm leading-relaxed">
              <div>
                <h3 className="font-bold text-brand text-base">Ease of use</h3>
                <p className="mt-1">
                  Your team will use the CRM daily. Look for a clear pipeline, simple contact and deal entry, and minimal training time. Free trials help you judge whether your sales process fits the tool.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-brand text-base">Sales pipeline management</h3>
                <p className="mt-1">
                  Stages, deal values, and activity tracking should match how you sell. Some CRMs are built for strict pipeline stages; others are more flexible. Choose one that supports your stages and reporting needs.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-brand text-base">Automation and workflows</h3>
                <p className="mt-1">
                  Workflow automation can move deals, send reminders, and assign tasks. Compare how much automation is included at each price tier and whether it fits your volume.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-brand text-base">Integrations with marketing tools</h3>
                <p className="mt-1">
                  CRM often sits alongside email, calendar, and marketing platforms. Check that your CRM integrates with the apps you already use so data stays in sync.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-brand text-base">Reporting and analytics</h3>
                <p className="mt-1">
                  Pipeline value, conversion by stage, and activity reports help you manage sales. Ensure the CRM offers the reports and dashboards you need without expensive add-ons.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ——— 6) Best CRM software by use case ——— */}
        <BestOfUseCaseEditorialSection
          headingCategoryLabel="CRM software"
          sectionSub="Find CRM software that fits your situation."
          items={useCaseEditorialItems}
        />

        <RoundupHowWeChoseSection
          categoryLabel="CRM software"
          compareHref="/crm/compare"
          guidesHref="/crm/guides"
          includePricingStudyLink
        />

        {/* ——— 7) Related comparisons ——— */}
        <section id="related-comparisons" className="scroll-mt-section border-b border-stone-200/80 bg-background py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Head-to-head comparisons to narrow your choice.">
              Related comparisons
            </SectionTitle>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed max-w-3xl">
              <Link href="/crm/compare" className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                View CRM comparisons
              </Link>
              {" "}to compare platforms side-by-side, or jump to a specific comparison below. For guides on CRM and sales pipelines, see our{" "}
              <Link href="/crm/guides" className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                CRM guides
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

        {/* ——— 8) FAQ ——— */}
        <section id="faqs" className="scroll-mt-section border-b border-stone-200/80 bg-white py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Quick answers to common questions.">
              Best CRM software FAQs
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

        {/* ——— 9) Methodology ——— */}
        <section id="methodology" className="scroll-mt-section border-b border-stone-200/80 bg-background py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Transparent process, small-business–focused criteria.">
              How we review CRM software
            </SectionTitle>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
              Our reviews are independent and updated on a regular cadence so you get current pricing and feature information.
            </p>
            <ul className="mt-4 space-y-2 text-muted-foreground text-sm leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-indigo shrink-0" aria-hidden>•</span>
                We evaluate CRM software around the workflows small businesses actually need, including contact and lead management, pipeline stages, reporting, and automation.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo shrink-0" aria-hidden>•</span>
                We compare pricing tiers, user limits, and add-ons so you can budget accurately.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo shrink-0" aria-hidden>•</span>
                Reviews are written for small businesses, sales teams, and startups—not only enterprise needs.
              </li>
            </ul>
            <p className="mt-5 text-muted-foreground text-sm leading-relaxed">
              BeltStack may earn a commission when you purchase through links on our site. Affiliate relationships do not determine our ratings, rankings, or recommendations.{" "}
              <Link href="/methodology" className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                Affiliate disclosure
              </Link>
            </p>
          </div>
        </section>
      </main>

      <Footer />

      {affiliateOpen && (
        <>
          <div className="fixed inset-0 z-50 bg-brand/60" aria-hidden onClick={() => setAffiliateOpen(false)} />
          <div
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg border border-stone-200 bg-white p-6 shadow-lg"
            role="dialog"
            aria-labelledby="best-crm-affiliate-title"
            aria-modal="true"
          >
            <h3 id="best-crm-affiliate-title" className="text-brand text-lg font-bold">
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
