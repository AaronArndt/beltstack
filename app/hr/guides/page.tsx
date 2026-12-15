import Link from "next/link";
import { Footer } from "@/components/Footer";
import { GuideLastUpdated } from "@/components/guides/GuideLastUpdated";
import { RelatedHrResources } from "@/components/guides/RelatedHrResources";
import { HR_GUIDES } from "@/lib/data/hrGuides";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";
import { BreadcrumbListJsonLd } from "@/components/BreadcrumbListJsonLd";

function SectionTitle({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="mb-4 sm:mb-5">
      <h2 className="text-brand text-2xl font-bold sm:text-3xl">{children}</h2>
      <div className="mt-2 h-[2px] w-14 bg-terracotta" aria-hidden />
      {sub && <p className="mt-1 text-muted-foreground text-sm sm:text-base">{sub}</p>}
    </div>
  );
}

type GuideCardProps = { title: string; href: string; description: string };

function GuideCard({ title, href, description }: GuideCardProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col rounded-lg border border-stone-200 bg-white p-5 shadow-sm transition-all duration-200 hover:shadow-sm hover:border-stone-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo focus-visible:ring-offset-2"
    >
      <h3 className="text-brand text-xl font-bold group-hover:text-indigo">{title}</h3>
      <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{description}</p>
      <span className="mt-4 inline-block text-sm font-semibold text-indigo group-hover:underline">
        Read guide →
      </span>
    </Link>
  );
}

export default function HrGuidesPage() {
  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* Hero */}
        <section className="bg-background">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
            <BreadcrumbListJsonLd items={[
              { label: "Home", href: "/" },
              { label: "HR", href: "/hr" },
              { label: "Guides" },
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
                    href="/hr"
                    className="text-gray-500 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo rounded"
                  >
                    HR
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li className="text-gray-700 font-medium" aria-current="page">
                  Guides
                </li>
              </ol>
            </nav>
            <h1 className="text-brand text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              HR Software Guides
            </h1>
            <p className="mt-3 text-muted-foreground text-base leading-relaxed max-w-3xl">
              HR software guides to help you choose tools for payroll, benefits, hiring, onboarding, and compliance.
              Learn what to look for when comparing HR platforms and how different options fit small businesses,
              startups, and growing teams.
            </p>
            <GuideLastUpdated date="March 12, 2026" />
          </div>
        </section>

        {/* Guides grid */}
        <section id="hr-guides" className="scroll-mt-section border-b border-stone-200/80 bg-white py-8 sm:py-11">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionTitle sub="Educational guides on how HR software works, what it costs, and how to choose the right platform.">
              HR Guides
            </SectionTitle>
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {HR_GUIDES.map((guide) => (
                <GuideCard key={guide.href} title={guide.title} href={guide.href} description={guide.description} />
              ))}
            </div>
          </div>
        </section>

        <RelatedHrResources />
      </main>

      <Footer />
    </div>
  );
}

export function generateMetadata() {
  return {
    ...canonicalMetadata("/hr/guides"),
    title: "HR Software Guides | BeltStack",
    description:
      "Learn how HR software works, how much HR tools cost, and how to choose the right HR platform for payroll, benefits, hiring, and compliance.",
  };
}

