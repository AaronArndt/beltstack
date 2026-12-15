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
  MORE_HELPDESK_OPTIONS,
} from "@/lib/data/helpdeskBestSoftware";
import { resolveBestOfUseCaseEditorials } from "@/lib/bestOf/resolveBestOfUseCaseEditorials";
import { getSoftwarePickCategoryRoutes } from "@/lib/data/softwarePickCards";

import { TrustIndicatorMark } from "@/components/trust/TrustIndicatorMark";
import { trustIndicatorAffiliateButtonClass, trustIndicatorListClass } from "@/lib/design-tokens";

const helpdeskPickRoutes = getSoftwarePickCategoryRoutes("helpdesk");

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

export default function BestHelpdeskSoftwarePage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [affiliateOpen, setAffiliateOpen] = useState(false);
  const useCaseEditorialItems = resolveBestOfUseCaseEditorials("helpdesk software", USE_CASE_LINKS);

  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* ——— 1) Hero ——— */}
        <section className="bg-background">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
            <BreadcrumbListJsonLd items={[
              { label: "Home", href: "/" },
              { label: "Helpdesk Software", href: "/helpdesk" },
              { label: "Best Helpdesk Software" },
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
                  <Link href="/helpdesk" className="text-gray-500 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded">
                    Helpdesk Software
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li className="text-brand font-medium" aria-current="page">
                  Best Helpdesk Software
                </li>
              </ol>
            </nav>
            <h1 className="text-brand text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Best Helpdesk Software (2026)
            </h1>
            <p className="mt-3 text-muted-foreground text-base leading-relaxed max-w-3xl">
              If your team handles customer issues daily, the best helpdesk software should centralize requests, assign work clearly, and keep response workflows consistent as volume grows.
            </p>
            <p className="mt-2 text-muted-foreground text-base leading-relaxed max-w-3xl">
              We compared ticketing workflows, automation, reporting, pricing, and team usability so the Key Takeaways shortlist is useful for implementation planning.
            </p>
            <RoundupHubLinksBlurb categoryPath="/helpdesk" categoryLabel="helpdesk software" />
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

        <RoundupTopPicksSummary picks={TOP_PICKS} routes={helpdeskPickRoutes} />

        {/* ——— 2) Best helpdesk software picks ——— */}
        <section
          id="best-helpdesk-picks"
          className="scroll-mt-section border-b border-stone-200/80 bg-white py-8 sm:py-11"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Why we picked each platform and who it fits.">
              Best Helpdesk Software Picks
            </SectionTitle>
            <RoundupSoftwarePicksSection picks={TOP_PICKS} routes={helpdeskPickRoutes} />
          </div>
        </section>

        {/* ——— 3) Comparison Table ——— */}
        <section
          id="comparison-table"
          className="scroll-mt-section border-b border-stone-200/80 bg-background py-8 sm:py-11"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Side-by-side at a glance.">
              Compare helpdesk software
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
                      <td className="px-4 py-4 text-muted-foreground">{row.startingPrice}</td>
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

        {/* ——— More helpdesk software options ——— */}
        <section
          id="more-options"
          className="scroll-mt-section border-b border-stone-200/80 bg-white py-8 sm:py-11"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Additional helpdesk tools worth considering.">
              More helpdesk software options
            </SectionTitle>
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {MORE_HELPDESK_OPTIONS.map((opt) => (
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

        {/* ——— How to choose helpdesk software ——— */}
        <section
          id="how-to-choose"
          className="scroll-mt-section border-b border-stone-200/80 bg-background py-8 sm:py-11"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="What to look for when you compare options.">
              How to choose helpdesk software
            </SectionTitle>
            <div className="mt-4 space-y-4 text-muted-foreground text-sm leading-relaxed">
              <div>
                <h3 className="font-bold text-brand text-base">Ticketing and workflow automation</h3>
                <p className="mt-1">
                  Look for clear ticket creation, assignment, and status workflows. Automation that routes by channel, priority, or keyword saves time. Compare how flexible workflows are and whether they match how your team triages and resolves issues.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-brand text-base">Multi-channel support (email, chat, social)</h3>
                <p className="mt-1">
                  Many customers contact support via email, chat, and social. Choose a helpdesk that unifies these in one inbox so agents see full conversation history. Check which channels are included at your price tier and whether you can add more as you grow.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-brand text-base">Customer history and CRM integration</h3>
                <p className="mt-1">
                  Support is easier when agents see past tickets, orders, or deal context. Look for built-in customer profiles or integrations with your CRM and ecommerce platform so you don’t have to switch tools to get context.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-brand text-base">Automation and routing capabilities</h3>
                <p className="mt-1">
                  Rules and automation can assign tickets, set priorities, send canned replies, and escalate. Compare how much automation is included and how easy it is to configure without developer help.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-brand text-base">Reporting and analytics</h3>
                <p className="mt-1">
                  Useful helpdesks offer response time, resolution time, volume by channel, and satisfaction metrics. Dashboards and exports help you manage SLAs and improve over time. Check that reporting meets your needs at the tier you’re considering.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ——— Best helpdesk software by use case ——— */}
        <BestOfUseCaseEditorialSection
          headingCategoryLabel="helpdesk software"
          sectionSub="Find helpdesk software that fits your situation."
          items={useCaseEditorialItems}
        />

        {/* ——— Related comparisons ——— */}
        <section
          id="related-comparisons"
          className="scroll-mt-section border-b border-stone-200/80 bg-background py-8 sm:py-11"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Head-to-head comparisons to narrow your choice.">
              Related comparisons
            </SectionTitle>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed max-w-3xl">
              <Link
                href="/helpdesk/compare"
                className="font-semibold text-indigo hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded"
              >
                View helpdesk comparisons
              </Link>{" "}
              to compare platforms side-by-side, or jump to a specific comparison below.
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
        <section id="faqs" className="scroll-mt-section border-b border-stone-200/80 bg-white py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Quick answers to common questions.">
              Best helpdesk software FAQs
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

        {/* ——— Methodology ——— */}
        <section id="methodology" className="scroll-mt-section border-b border-stone-200/80 bg-background py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Transparent process, small-business–focused criteria.">
              How we review helpdesk software
            </SectionTitle>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
              Our reviews are independent and updated on a regular cadence so you get current pricing and feature information.
            </p>
            <ul className="mt-4 space-y-2 text-muted-foreground text-sm leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-indigo shrink-0" aria-hidden>•</span>
                We evaluate helpdesk software around ticketing, routing, multi-channel inbox, and reporting.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo shrink-0" aria-hidden>•</span>
                We compare pricing per agent or user, channel support, and integration options so you can budget accurately.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo shrink-0" aria-hidden>•</span>
                Reviews are written for small businesses, startups, and support teams—not only enterprise needs.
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
            aria-labelledby="best-helpdesk-affiliate-title"
            aria-modal="true"
          >
            <h3 id="best-helpdesk-affiliate-title" className="text-brand text-lg font-bold">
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
