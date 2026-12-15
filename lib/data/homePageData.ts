/**
 * Homepage content and discovery data.
 * Used by app/page.tsx for the software-discovery homepage.
 */

import { getCrmCanonicalRating } from "@/lib/data/crmCanonicalRating";

export type FeaturedSoftwareCard = {
  name: string;
  categoryLabel: string;
  rating: string;
  logoSrc: string;
  features: string[];
  reviewHref: string;
  visitUrl: string;
};

export const FEATURED_SOFTWARE: FeaturedSoftwareCard[] = [
  {
    name: "Gusto",
    categoryLabel: "Payroll",
    rating: "4.8",
    logoSrc: "/Logos/gusto.jpeg",
    features: ["Full-service payroll", "Contractor payments", "HR onboarding"],
    reviewHref: "/payroll/review/gusto",
    visitUrl: "https://gusto.com",
  },
  {
    name: "QuickBooks Online",
    categoryLabel: "Accounting",
    rating: "4.6",
    logoSrc: "/Logos/quickbooks.png",
    features: ["Bookkeeping", "Invoicing", "Reporting"],
    reviewHref: "/accounting/review/quickbooks-online",
    visitUrl: "https://quickbooks.intuit.com",
  },
  {
    name: "HubSpot",
    categoryLabel: "CRM",
    rating: getCrmCanonicalRating("hubspot", "4.6"),
    logoSrc: "/Logos/hubspot.jpeg",
    features: ["Sales pipeline", "Contact management", "Marketing integrations"],
    reviewHref: "/crm/review/hubspot",
    visitUrl: "https://go.try-hubspot.com/L0dLoo",
  },
  {
    name: "Zendesk",
    categoryLabel: "Helpdesk",
    rating: "4.5",
    logoSrc: "/Logos/zendesk.jpeg",
    features: ["Ticketing workflows", "Multi-channel support", "Automation"],
    reviewHref: "/helpdesk/review/zendesk",
    visitUrl: "https://www.zendesk.com",
  },
  {
    name: "ServiceTitan",
    categoryLabel: "Field Service",
    rating: "4.7",
    logoSrc: "/Logos/servicetitan.png",
    features: ["Dispatching", "Estimates & invoicing", "Revenue growth"],
    reviewHref: "/field-service/review/servicetitan",
    visitUrl: "https://www.servicetitan.com",
  },
  {
    name: "Square",
    categoryLabel: "POS",
    rating: "4.6",
    logoSrc: "/Logos/square.jpeg",
    features: ["POS + payments", "Inventory tracking", "Easy SMB setup"],
    reviewHref: "/pos/review/square-pos",
    visitUrl: "https://square.sjv.io/ZV7OPR",
  },
];

export type HomepageCategory = {
  label: string;
  href: string;
  description: string;
};

/** Presentational homepage grouping only — does not change category ownership or routes. */
export const HOMEPAGE_CATEGORY_GROUPS: {
  title: string;
  categories: HomepageCategory[];
}[] = [
  {
    title: "Run your business",
    categories: [
      { label: "Field Service", href: "/field-service", description: "Scheduling, dispatch, estimates" },
      { label: "Scheduling", href: "/scheduling", description: "Appointments, booking, calendars" },
      { label: "Project Management", href: "/project-management", description: "Projects, tasks, collaboration" },
      { label: "Time Tracking", href: "/time-tracking", description: "Billable hours, teams, reporting" },
    ],
  },
  {
    title: "Money & team",
    categories: [
      { label: "Accounting", href: "/accounting", description: "Bookkeeping, invoicing, expenses" },
      { label: "Invoicing", href: "/invoicing", description: "Invoices, payments, recurring billing" },
      { label: "Payroll", href: "/payroll", description: "Pay teams, contractors, filings" },
      { label: "HR", href: "/hr", description: "Hiring, onboarding, people operations" },
      { label: "Payment Processing", href: "/payment-processing", description: "Card readers, invoicing, online checkout" },
      { label: "POS", href: "/pos", description: "Point of sale, payments, inventory" },
    ],
  },
  {
    title: "Customers & growth",
    categories: [
      { label: "CRM", href: "/crm", description: "Leads, pipelines, follow-up" },
      { label: "Lead Generation", href: "/lead-generation", description: "Capture and qualify more leads" },
      { label: "Email Marketing", href: "/email-marketing", description: "Automate campaigns and follow-ups" },
      { label: "Reputation Management", href: "/reputation-management", description: "Monitor and improve online reviews" },
      { label: "Call Tracking", href: "/call-tracking", description: "Track call sources and campaign ROI" },
    ],
  },
  {
    title: "Online presence",
    categories: [
      { label: "Website Builders", href: "/website-builders", description: "Build and launch your business site" },
      { label: "SEO Tools", href: "/seo-tools", description: "Rank higher with search optimization" },
    ],
  },
  {
    title: "Operations",
    categories: [
      { label: "Helpdesk", href: "/helpdesk", description: "Support tickets, live chat, customer messaging" },
      { label: "Inventory", href: "/inventory", description: "Inventory, stock, and product tracking" },
    ],
  },
];

export const SOFTWARE_CATEGORIES: HomepageCategory[] = HOMEPAGE_CATEGORY_GROUPS.flatMap(
  (group) => group.categories
);

export const POPULAR_COMPARISONS = [
  { label: "Gusto vs OnPay", href: "/payroll/compare/gusto-vs-onpay" },
  { label: "HubSpot vs Salesforce", href: "/crm/compare/hubspot-vs-salesforce" },
  { label: "Zendesk vs Freshdesk", href: "/helpdesk/compare/zendesk-vs-freshdesk" },
  { label: "Square vs Shopify POS", href: "/pos/compare/square-pos-vs-shopify-pos" },
  { label: "Housecall Pro vs ServiceTitan", href: "/field-service/compare/housecall-pro-vs-servicetitan" },
] as const;

export const COMPARE_HUB_LINKS = [
  { label: "Payroll comparisons", href: "/payroll/compare" },
  { label: "CRM comparisons", href: "/crm/compare" },
  { label: "Helpdesk comparisons", href: "/helpdesk/compare" },
] as const;

export const BEST_SOFTWARE_ROUNDUPS = [
  { label: "Best Payroll Software", href: "/payroll/best-payroll-software" },
  { label: "Best CRM Software", href: "/crm/best-crm-software" },
  { label: "Best Helpdesk Software", href: "/helpdesk/best-helpdesk-software" },
  { label: "Best Project Management Software", href: "/project-management/best-project-management-software" },
  { label: "Best Field Service Software", href: "/field-service/best-field-service-software" },
  { label: "Best POS Software", href: "/pos/best-pos-software" },
  { label: "Best Inventory Software", href: "/inventory/best-inventory-software" },
  { label: "Best HR Software", href: "/hr/best-hr-software" },
  { label: "Best Scheduling Software", href: "/scheduling/best-scheduling-software" },
  { label: "Best Accounting Software", href: "/accounting/best-accounting-software" },
] as const;

export const TRADES = [
  { label: "HVAC", href: "/hvac" },
  { label: "Plumbing", href: "/plumbing" },
  { label: "Electrical", href: "/electrical" },
  { label: "Landscaping", href: "/landscaping" },
  { label: "Roofing", href: "/roofing" },
  { label: "Painting", href: "/painting" },
  { label: "General Contractors", href: "/general-contractors" },
  { label: "Cleaning Services", href: "/cleaning-services" },
] as const;

export const LATEST_GUIDES = [
  { title: "How Payroll Software Works", href: "/payroll/guides/how-payroll-software-works", category: "Payroll" },
  { title: "How to Choose Field Service Software", href: "/field-service/guides/how-to-choose-field-service-software", category: "Field Service" },
  { title: "How to Choose HR Software for a Small Business", href: "/hr/guides/best-hr-software-for-small-business", category: "HR" },
  { title: "Project Management for Small Business", href: "/project-management/guides/project-management-for-small-business", category: "Project Management" },
  { title: "Helpdesk Software for Startups", href: "/helpdesk/guides/helpdesk-software-for-startups", category: "Helpdesk" },
  { title: "Inventory Software for Ecommerce", href: "/inventory/guides/inventory-software-for-ecommerce", category: "Inventory" },
] as const;

export const TRUST_ITEMS = [
  {
    heading: "Editorial ratings",
    body: "BeltStack ratings are editorial evaluations, not user-review averages. Scores consider pricing and value, features, ease of adoption, support, integrations, and workflow fit.",
  },
  {
    heading: "Built for small businesses",
    body: "We evaluate software around small-business and service-business workflows—how you get paid, run jobs, and grow—not enterprise checklists.",
  },
  {
    heading: "Affiliate disclosure",
    body: "BeltStack may earn a commission when you purchase through links on our site. Affiliate relationships do not determine our ratings, rankings, or recommendations.",
  },
] as const;

/**
 * Map search query (lowercase, trimmed) to destination URL.
 * Used for hero search routing without a full search API.
 */
export const SEARCH_DESTINATIONS: Record<string, string> = {
  gusto: "/payroll/review/gusto",
  quickbooks: "/accounting/review/quickbooks-online",
  hubspot: "/crm/review/hubspot",
  salesforce: "/crm/review/salesforce",
  zendesk: "/helpdesk/review/zendesk",
  freshdesk: "/helpdesk/review/freshdesk",
  servicetitan: "/field-service/review/servicetitan",
  jobber: "/field-service/review/jobber",
  square: "/pos/review/square-pos",
  shopify: "/pos/review/shopify-pos",
  payroll: "/payroll",
  "payroll software": "/payroll",
  accounting: "/accounting",
  "accounting software": "/accounting",
  crm: "/crm",
  "crm software": "/crm",
  helpdesk: "/helpdesk",
  "helpdesk software": "/helpdesk",
  "field service": "/field-service",
  "field service software": "/field-service",
  pos: "/pos",
  "pos software": "/pos",
  inventory: "/inventory",
  "inventory software": "/inventory",
  scheduling: "/scheduling",
  "scheduling software": "/scheduling",
  hr: "/hr",
  "hr software": "/hr",
  invoicing: "/invoicing",
  "time tracking": "/time-tracking",
  "project management": "/project-management",
  contractors: "/payroll/best-for/contractors",
  "payroll for contractors": "/payroll/best-for/contractors",
  hvac: "/hvac",
  plumbing: "/plumbing",
  roofing: "/roofing",
  painting: "/painting",
  "general contractors": "/general-contractors",
  "general-contractors": "/general-contractors",
  "small business": "/payroll/best-for/small-business",
};
