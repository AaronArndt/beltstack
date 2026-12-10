import { getProjectManagementReviewUrl, getProjectManagementCompareUrl, getProjectManagementBestForUrl, getProjectManagementAlternativeUrl } from "@/lib/routes";
import type { ComparisonTemplateProps } from "@/components/comparisons/ComparisonTemplate";

export function getProjectManagementCompareUrlFromSlug(slug: string): string {
  return `/project-management/compare/${slug}`;
}

/** Product refs for project management comparisons — reuse for consistent review links. */
const P = {
  asana: {
    name: "Asana",
    slug: "asana",
    reviewHref: getProjectManagementReviewUrl("asana"),
    logoSrc: "/Logos/asuna.jpeg",
    visitUrl: "https://asana.com",
    bestForSummary: "Structured projects and tasks for small teams.",
    rating: "4.6",
    startingPrice: "Free tier",
  },
  clickup: {
    name: "ClickUp",
    slug: "clickup",
    reviewHref: getProjectManagementReviewUrl("clickup"),
    logoSrc: "/Logos/clickup.jpeg",
    visitUrl: "https://clickup.com",
    bestForSummary: "Highly customizable workspace with tasks, docs, and dashboards.",
    rating: "4.5",
    startingPrice: "Free tier",
  },
  monday: {
    name: "Monday",
    slug: "monday",
    reviewHref: getProjectManagementReviewUrl("monday"),
    logoSrc: "/Logos/monday.jpeg",
    visitUrl: "https://monday.com",
    bestForSummary: "Visual boards and automations for projects and operations.",
    rating: "4.4",
    startingPrice: "From ~$10/user/mo",
  },
  trello: {
    name: "Trello",
    slug: "trello",
    reviewHref: getProjectManagementReviewUrl("trello"),
    logoSrc: "/Logos/trello.png",
    visitUrl: "https://trello.com",
    bestForSummary: "Simple Kanban boards for lightweight projects.",
    rating: "4.3",
    startingPrice: "Free tier",
  },
  notion: {
    name: "Notion",
    slug: "notion",
    reviewHref: getProjectManagementReviewUrl("notion"),
    logoSrc: "/Logos/notion.png",
    visitUrl: "https://www.notion.so",
    bestForSummary: "Docs and databases that can double as project boards.",
    rating: "4.4",
    startingPrice: "Free tier",
  },
  goodday: {
    name: "GoodDay",
    slug: "goodday",
    reviewHref: getProjectManagementReviewUrl("goodday"),
    logoSrc: "/Logos/goodday.jpeg",
    visitUrl: "https://www.goodday.work/",
    bestForSummary: "Structured projects, workflows, and later time or workload tracking.",
    rating: "4.4",
    startingPrice: "Free for a small team",
  },
  wrike: {
    name: "Wrike",
    slug: "wrike",
    reviewHref: getProjectManagementReviewUrl("wrike"),
    logoSrc: "/Logos/wrike.png",
    visitUrl: "https://www.wrike.com",
    bestForSummary: "Complex portfolios, dependencies, and enterprise reporting.",
    rating: "4.3",
    startingPrice: "From ~$9.80/user/mo",
  },
} as const;

const RELEVANT_LINKS = [
  { label: "Best for freelancers", href: getProjectManagementBestForUrl("freelancers") },
  { label: "Best for small business", href: getProjectManagementBestForUrl("small-business") },
  { label: "Best for agencies", href: getProjectManagementBestForUrl("agencies") },
  { label: "Best for startups", href: getProjectManagementBestForUrl("startups") },
  { label: "Best for remote teams", href: getProjectManagementBestForUrl("remote-teams") },
  { label: "Best for HVAC", href: getProjectManagementBestForUrl("hvac") },
  { label: "Best for plumbing", href: getProjectManagementBestForUrl("plumbing") },
  { label: "Best for electricians", href: getProjectManagementBestForUrl("electricians") },
  { label: "Best for painting", href: getProjectManagementBestForUrl("painting") },
  { label: "Best for roofing", href: getProjectManagementBestForUrl("roofing") },
  { label: "Best for general contractors", href: getProjectManagementBestForUrl("general-contractors") },
  { label: "Best for landscaping", href: getProjectManagementBestForUrl("landscaping") },
  { label: "Best for construction", href: getProjectManagementBestForUrl("construction") },
  { label: "Best for remodeling", href: getProjectManagementBestForUrl("remodeling") },
  { label: "Best for handyman", href: getProjectManagementBestForUrl("handyman") },
  { label: "Best for property management", href: getProjectManagementBestForUrl("property-management") },
  { label: "Best for pest control", href: getProjectManagementBestForUrl("pest-control") },
  { label: "Best for pool service", href: getProjectManagementBestForUrl("pool-service") },
  { label: "Best for junk removal", href: getProjectManagementBestForUrl("junk-removal") },
  { label: "Best for moving companies", href: getProjectManagementBestForUrl("moving") },
];

function buildComparison(
  slug: string,
  productAKey: keyof typeof P,
  productBKey: keyof typeof P,
  content: Omit<ComparisonTemplateProps, "productA" | "productB" | "categoryHref" | "categoryLabel">
): [string, ComparisonTemplateProps] {
  return [
    slug,
    {
      ...content,
      productA: P[productAKey],
      productB: P[productBKey],
      categoryHref: "/project-management",
      categoryLabel: "Project management",
    },
  ];
}

const BASE_FEATURE_ROWS: ComparisonTemplateProps["featureComparison"] = [
  {
    feature: "Tasks & projects",
    productA: "Projects, tasks, and subtasks",
    productB: "Projects, tasks, and subtasks",
    supportA: "supported",
    supportB: "supported",
  },
  {
    feature: "Views",
    productA: "List, board, calendar",
    productB: "List, board, calendar",
    supportA: "supported",
    supportB: "supported",
  },
  {
    feature: "Collaboration",
    productA: "Comments & file attachments",
    productB: "Comments & file attachments",
    supportA: "supported",
    supportB: "supported",
  },
  {
    feature: "Integrations",
    productA: "Popular work tools & integrations",
    productB: "Popular work tools & integrations",
    supportA: "supported",
    supportB: "supported",
  },
];

const comparisonEntries: [string, ComparisonTemplateProps][] = [
  buildComparison("asana-vs-clickup", "asana", "clickup", {
    summaryParagraph:
      "Asana and ClickUp both deliver capable project management. Asana focuses on clarity and structured projects, while ClickUp leans into extreme flexibility and an all-in-one workspace.",
    quickRecommendationA:
      "Choose Asana if you want a polished, opinionated project tool that most teams can adopt quickly.",
    quickRecommendationB:
      "Choose ClickUp if you want to model many different workflows in one workspace and are willing to invest in setup.",
    quickVerdictParagraphs: [
      "Asana is often easier for mixed teams to adopt: list and board views, clear assignees, and straightforward project structures. It gives you enough configuration to mirror most small-business workflows without overwhelming people.",
      "ClickUp offers more flexibility: spaces, folders, lists, custom fields, docs, and dashboards can handle everything from product roadmaps to operations. The tradeoff is complexity—someone should own the setup so the workspace stays navigable.",
      "If you value simplicity and fast adoption, Asana usually wins. If you need to consolidate many tools and have appetite for configuration, ClickUp can be the better long-term home.",
    ],
    decisionGuideA: [
      "You want a structured, easy-to-understand project tool.",
      "You have cross-functional teams that need a clear shared view.",
      "You prefer a simpler configuration story over maximum flexibility.",
    ],
    decisionGuideB: [
      "You want one workspace for tasks, docs, and dashboards.",
      "You have complex or varied workflows across teams.",
      "You are comfortable assigning an owner to maintain the setup.",
    ],
    ratingsComparison: [
      { category: "Ease of use", productA: "4.6", productB: "4.2" },
      { category: "Customization", productA: "4.3", productB: "4.7" },
      { category: "Pricing & value", productA: "4.4", productB: "4.5" },
    ],
    featureComparison: [
      ...BASE_FEATURE_ROWS,
      {
        feature: "Workspace breadth",
        productA: "Projects and tasks only",
        productB: "Tasks, docs, whiteboards, dashboards",
        supportA: "partial",
        supportB: "supported",
        stronger: "B",
      },
    ],
    pricingComparison:
      "Both tools offer free tiers and per-user paid plans. Asana’s paid plans focus on extra views, custom fields, and reporting. ClickUp’s paid plans unlock more storage, automation, and advanced workspace features; its free tier is generous.",
    prosConsA: {
      pros: [
        "Balanced feature set that fits many teams.",
        "Clean interface and strong adoption story.",
        "Multiple views without overwhelming configuration.",
      ],
      cons: [
        "Less flexible than ClickUp for unusual workflows.",
        "Advanced reporting and portfolios on higher tiers.",
      ],
    },
    prosConsB: {
      pros: [
        "Very flexible structure that can model many processes.",
        "Docs and dashboards in the same tool as tasks.",
        "Competitive pricing, especially at scale.",
      ],
      cons: [
        "Can feel complex without careful setup.",
        "Easy to over-configure and confuse new users.",
      ],
    },
    bestFor: [
      {
        heading: "Best for teams that want structure without complexity",
        body: "Asana is best for small and mid-size teams that want a clear project tool that most people can use without training.",
      },
      {
        heading: "Best for teams that want an all-in-one workspace",
        body: "ClickUp is best for teams that want to consolidate tasks, docs, and dashboards and are comfortable investing in configuration.",
      },
    ],
    alternatives: [
      {
        name: "Monday",
        href: getProjectManagementReviewUrl("monday"),
        description: "Visual boards and automations if you want a more visual alternative.",
      },
      {
        name: "Notion",
        href: getProjectManagementReviewUrl("notion"),
        description: "Doc- and database-first approach to projects.",
      },
    ],
    faqs: [
      {
        q: "Is Asana or ClickUp easier to use?",
        a: "Most teams find Asana easier to adopt quickly thanks to its more opinionated structure. ClickUp can be just as usable once configured, but takes more work to get there.",
      },
      {
        q: "Which is cheaper: Asana or ClickUp?",
        a: "Both offer free tiers and paid plans. ClickUp is often slightly more aggressive on pricing for the amount of functionality it includes.",
      },
    ],
    sidebarWinners: [
      { label: "Winner for ease of use", winner: "A" },
      { label: "Winner for customization", winner: "B" },
    ],
    moreComparisons: [
      { label: "Asana vs Monday", href: getProjectManagementCompareUrl("asana-vs-monday") },
      { label: "ClickUp vs Trello", href: getProjectManagementCompareUrl("clickup-vs-trello") },
      { label: "Notion vs Trello", href: getProjectManagementCompareUrl("notion-vs-trello") },
    ],
    relevantTradeLinks: RELEVANT_LINKS,
    heroCallouts: [
      {
        label: "Best for most small teams",
        winner: "A",
        reason: "Asana offers a simpler, more opinionated project model that fits many teams with minimal setup.",
      },
      {
        label: "Best for consolidation",
        winner: "B",
        reason: "ClickUp can replace several tools if you configure it well.",
      },
    ],
  }),

  buildComparison("asana-vs-monday", "asana", "monday", {
    summaryParagraph:
      "Asana and Monday both give you modern project management. Asana leans toward structured projects and tasks; Monday leans toward visual boards and workflows that can span projects and operations.",
    quickRecommendationA:
      "Choose Asana if you primarily need clear projects, tasks, and deadlines with a familiar list-and-board feel.",
    quickRecommendationB:
      "Choose Monday if you want highly visual boards, automations, and the option to manage more than just projects in one system.",
    quickVerdictParagraphs: [
      "Asana works well when your main need is project execution: planning tasks, tracking deadlines, and giving each owner a clear to-do list.",
      "Monday is especially strong when you treat many business processes as boards—content production, hiring, support queues, and more.",
      "If you want a focused project tool, Asana is often enough. If you’d like your project system to double as a broader work OS, Monday may be the better fit.",
    ],
    decisionGuideA: [
      "You mostly run projects and tasks, not complex operational workflows.",
      "You prefer a classic project structure with sections, lists, and boards.",
    ],
    decisionGuideB: [
      "You want to build visual boards for many types of work.",
      "You care about automations that update boards and notify teammates.",
    ],
    ratingsComparison: [],
    featureComparison: BASE_FEATURE_ROWS,
    pricingComparison:
      "Both tools use per-user pricing with several tiers. Monday often bundles more views and automation into earlier plans; Asana’s pricing is competitive when you focus on project management only.",
    prosConsA: {
      pros: ["Clear project structure", "Strong for task ownership", "Multiple useful views"],
      cons: ["Less flexible than Monday for ops-style workflows"],
    },
    prosConsB: {
      pros: ["Highly visual boards", "Strong automations", "Good for many types of work beyond projects"],
      cons: ["Can be more than you need if you only run a few projects"],
    },
    bestFor: [
      {
        heading: "Best for project-focused teams",
        body: "Asana fits teams whose main need is planning and delivering projects with clear task lists and owners.",
      },
      {
        heading: "Best for teams that want a work OS",
        body: "Monday fits teams that want one visual system for projects, ops, and other recurring workflows.",
      },
    ],
    alternatives: [],
    faqs: [],
    sidebarWinners: [
      { label: "Winner for classic projects", winner: "A" },
      { label: "Winner for visual workflows", winner: "B" },
    ],
    moreComparisons: [
      { label: "Asana vs ClickUp", href: getProjectManagementCompareUrl("asana-vs-clickup") },
      { label: "Monday vs Wrike", href: getProjectManagementCompareUrl("monday-vs-wrike") },
    ],
    relevantTradeLinks: RELEVANT_LINKS,
    heroCallouts: [],
  }),

  buildComparison("clickup-vs-trello", "clickup", "trello", {
    summaryParagraph:
      "ClickUp and Trello both use boards to organize work. ClickUp can replace multiple tools with tasks, docs, and dashboards; Trello is a lightweight Kanban board that excels at simple projects.",
    quickRecommendationA:
      "Choose ClickUp if you want one flexible workspace that can scale beyond basic boards.",
    quickRecommendationB:
      "Choose Trello if you want the simplest possible board for yourself or a small team.",
    quickVerdictParagraphs: [
      "Trello is one of the easiest tools for teams to adopt. Cards on a board with checklists and due dates are enough for many personal and small-team projects.",
      "ClickUp brings more structure and additional building blocks—spaces, lists, docs, and dashboards. That helps when you outgrow basic boards but increases complexity.",
      "If your current struggle is that everything is scattered and under-structured, ClickUp is appealing. If you simply need a shared board that everyone understands in minutes, Trello is hard to beat.",
    ],
    decisionGuideA: [
      "You know you will eventually outgrow a basic board.",
      "You want reporting, docs, and more customizable structures.",
    ],
    decisionGuideB: [
      "You need a fast, simple shared board today.",
      "You do not have a dedicated owner for configuring tools.",
    ],
    ratingsComparison: [],
    featureComparison: [
      ...BASE_FEATURE_ROWS,
      {
        feature: "Workspace breadth",
        productA: "Tasks, docs, dashboards, goals",
        productB: "Boards and cards",
        supportA: "supported",
        supportB: "partial",
        stronger: "A",
      },
    ],
    pricingComparison:
      "Both tools have strong free plans. Trello’s paid plans add more automation and Power-Ups; ClickUp’s paid plans add storage, advanced features, and more automation.",
    prosConsA: {
      pros: ["All-in-one workspace potential", "Deeper reporting and structure", "Good value per seat"],
      cons: ["Setup effort required", "Can feel busy for very small teams"],
    },
    prosConsB: {
      pros: ["Extremely simple and approachable", "Great for ad-hoc projects and personal boards"],
      cons: ["Limited structure for scaling teams", "Reporting and cross-board views are basic"],
    },
    bestFor: [
      {
        heading: "Best for scaling teams",
        body: "ClickUp is better if you expect to manage many projects and want more tooling around them.",
      },
      {
        heading: "Best for simple boards",
        body: "Trello is better if you want to stay lean and avoid managing a complex tool.",
      },
    ],
    alternatives: [],
    faqs: [],
    sidebarWinners: [
      { label: "Winner for simplicity", winner: "B" },
      { label: "Winner for long-term flexibility", winner: "A" },
    ],
    moreComparisons: [
      { label: "Asana vs ClickUp", href: getProjectManagementCompareUrl("asana-vs-clickup") },
      { label: "Notion vs Trello", href: getProjectManagementCompareUrl("notion-vs-trello") },
    ],
    relevantTradeLinks: RELEVANT_LINKS,
    heroCallouts: [],
  }),

  buildComparison("notion-vs-trello", "notion", "trello", {
    summaryParagraph:
      "Notion and Trello can both manage projects. Notion is doc-first with databases and rich pages; Trello is board-first with simple cards and checklists.",
    quickRecommendationA:
      "Choose Notion if documentation and knowledge sharing are central and you want projects to live in the same place.",
    quickRecommendationB:
      "Choose Trello if you just need simple Kanban boards for tasks with minimal setup.",
    quickVerdictParagraphs: [
      "Notion shines when you maintain docs, wikis, and databases alongside task tracking. You can build lightweight CRMs, content calendars, and project trackers all from the same building blocks.",
      "Trello is optimized for one thing: visual boards with cards moving across columns. It is less flexible as a knowledge base but faster to set up for task lists.",
      "If your team spends as much time in docs as in task lists, Notion is often the better long-term home. If you just want to see tasks in columns, Trello remains a classic.",
    ],
    decisionGuideA: [],
    decisionGuideB: [],
    ratingsComparison: [],
    featureComparison: BASE_FEATURE_ROWS,
    pricingComparison:
      "Both tools offer free plans and modestly priced paid tiers. Pricing differences usually matter less than which model—doc-first vs board-first—your team prefers.",
    prosConsA: {
      pros: [],
      cons: [],
    },
    prosConsB: {
      pros: [],
      cons: [],
    },
    bestFor: [],
    alternatives: [],
    faqs: [],
    sidebarWinners: [],
    moreComparisons: [
      { label: "ClickUp vs Trello", href: getProjectManagementCompareUrl("clickup-vs-trello") },
      { label: "Asana vs ClickUp", href: getProjectManagementCompareUrl("asana-vs-clickup") },
    ],
    relevantTradeLinks: RELEVANT_LINKS,
    heroCallouts: [],
  }),

  buildComparison("monday-vs-wrike", "monday", "wrike", {
    summaryParagraph:
      "Monday and Wrike both target teams that manage many projects. Monday is friendlier and board-based; Wrike is better for complex portfolios, dependencies, and enterprise-style reporting.",
    quickRecommendationA:
      "Choose Monday if you want a visual, approachable work OS that can cover projects and other workflows.",
    quickRecommendationB:
      "Choose Wrike if you manage complex portfolios with many dependencies, approvals, and enterprise requirements.",
    quickVerdictParagraphs: [
      "Monday is strong for small and mid-size teams that want visual boards, automations, and easy-to-understand views.",
      "Wrike is more at home in environments with PMOs, multiple portfolios, and deeper reporting needs.",
      "If you are a growing small business or agency, Monday tends to be the easier fit. If you are replacing legacy PM systems at scale, Wrike may be worth the extra complexity.",
    ],
    decisionGuideA: [],
    decisionGuideB: [],
    ratingsComparison: [],
    featureComparison: BASE_FEATURE_ROWS,
    pricingComparison:
      "Monday and Wrike both use per-user pricing; Wrike’s enterprise-focused tiers can cost more but include additional governance and reporting features.",
    prosConsA: {
      pros: [],
      cons: [],
    },
    prosConsB: {
      pros: [],
      cons: [],
    },
    bestFor: [],
    alternatives: [],
    faqs: [],
    sidebarWinners: [],
    moreComparisons: [
      { label: "Asana vs Monday", href: getProjectManagementCompareUrl("asana-vs-monday") },
      { label: "Asana vs ClickUp", href: getProjectManagementCompareUrl("asana-vs-clickup") },
      { label: "ClickUp vs Trello", href: getProjectManagementCompareUrl("clickup-vs-trello") },
    ],
    relevantTradeLinks: RELEVANT_LINKS,
    heroCallouts: [],
  }),

  buildComparison("goodday-vs-notion", "goodday", "notion", {
    summaryParagraph:
      "GoodDay is a structured work-management system for projects, tasks, workflows, and later time or workload tracking. Notion is a connected workspace for documents, wikis, and databases that can also track projects.",
    quickRecommendationA:
      "Choose GoodDay if the team needs nested projects, dependencies, a named next owner, and a path to timesheets or workload views.",
    quickRecommendationB:
      "Choose Notion if the team needs a wiki, flexible databases, and project tracking built from the same pages.",
    quickVerdictParagraphs: [
      "GoodDay starts from projects and tasks. Folders and projects can nest, tasks carry assignees, due dates, and dependencies, and Action Required names the person who owns the next step. List, board, table, calendar, timeline, document, and whiteboard views are part of the product. Gantt charts, time tracking, and automations are on Professional. Workload and resource planning, plus AI chat and agents, are on Business.",
      "Notion starts from pages and databases. A database can be a table, list, board, gallery, calendar, or timeline, and each row is its own page, so a task, a meeting note, and a procedure can live in one workspace. The pricing page lists databases with subtasks, dependencies, and custom properties. Plus adds custom forms, charts, and database automations. Business is where Notion includes its agent, meeting notes, and a monthly AI credit allowance.",
      "A service business that lives in deadlines, handoffs, and timesheets will get further in GoodDay before it has to invent a system. A business whose main asset is the wiki, the SOP library, and a custom database will get further in Notion. Many teams keep both: Notion for the knowledge base, GoodDay for delivery. Neither product is a field-service suite or a construction accounting system.",
    ],
    researchNote:
      "Pricing and plan gates were checked on December 10, 2026 against goodday.work/pricing, goodday.work/features, goodday.work/integrations, notion.com/pricing, notion.com/help/guides/using-database-views, and notion.com/integrations. Scores in the ratings table are the published BeltStack review ratings, not a timed setup test. The GoodDay review describes a guided introduction and an introductory tutorial on new accounts; that note is limited to onboarding, not a full product test.",
    decisionGuideAHeading: "Choose GoodDay if",
    decisionGuideBHeading: "Choose Notion if",
    decisionGuideA: [
      "You want projects, nested folders, and tasks as the structure of the workspace.",
      "You need dependencies, custom statuses, and a named next owner on each item.",
      "You expect to add Gantt planning and time tracking on Professional, or workload views on Business.",
      "Managers want portfolio, tasks-by-user, and progress views that ship with the product.",
      "A small team can start on the free plan and pay when it needs time reports or a Gantt chart.",
    ],
    decisionGuideB: [
      "Company knowledge, wikis, and SOPs are the center of the workspace.",
      "You want to design your own databases, relations, and views instead of adopting a fixed project tree.",
      "Meeting notes, specs, and the task list should be the same kind of page.",
      "You want Notion's writing tools, agent, and meeting notes, which are packaged on Business.",
      "You are willing to configure filters, templates, and automations before the tracker feels finished.",
    ],
    decisionGuideNeither: [
      "You need dispatch, estimates, and invoicing for technicians in the field. These products track office and project work.",
      "You need construction job costing or payroll in the same system. GoodDay's finance tools are a module, and invoices are listed on Enterprise. Notion does not publish a job-costing product.",
      "You want one simple board and will not maintain custom workflows or a wiki. A lighter board such as Trello is the closer fit.",
    ],
    heroCallouts: [
      { label: "Project execution", winner: "A", reason: "Nested projects, dependencies, and a next owner are built in." },
      { label: "Knowledge base", winner: "B", reason: "Pages, wikis, and databases are the workspace." },
      { label: "Time and workload", winner: "A", reason: "Timesheets are on Professional. Workload is on Business." },
    ],
    sidebarWinners: [
      { label: "Winner for structured delivery", winner: "A" },
      { label: "Winner for documentation", winner: "B" },
      { label: "Winner for time and resources", winner: "A" },
      { label: "Winner for custom databases", winner: "B" },
    ],
    ratingsComparison: [
      { category: "Features", productA: "4.5", productB: "4.4" },
      { category: "Pricing", productA: "4.5", productB: "4.5" },
      { category: "Ease of Use", productA: "4.2", productB: "4.3" },
      { category: "Integrations", productA: "4.3", productB: "4.4" },
    ],
    featureComparisonSub: "Plan names are the ones published on each vendor's pricing page in December 2026.",
    featureComparison: [
      { feature: "Projects and tasks", productA: "Folders, projects, tasks, subtasks, checklists, multiple assignees, and due dates", productB: "Database items that are also pages, with subtasks as a database feature", supportA: "supported", supportB: "supported", stronger: "A" },
      { feature: "Dependencies", productA: "Task and project dependencies, including auto-scheduling related tasks", productB: "Database dependencies that can shift dates when a blocking item moves", supportA: "supported", supportB: "supported", stronger: "A" },
      { feature: "Custom workflows", productA: "Custom statuses and workflows. Custom fields, task types, and story points start on Professional", productB: "Status, select, and other properties you add to a database", supportA: "supported", supportB: "partial" },
      { feature: "Recurring work", productA: "Recurring tasks and events on Professional", productB: "Recurring templates you build; not a named recurring-task module on the pricing page", supportA: "supported", supportB: "partial", stronger: "A" },
      { feature: "List, board, table, calendar", productA: "List, board, table, and calendar views", productB: "List, board, table, and calendar database layouts", supportA: "supported", supportB: "supported" },
      { feature: "Timeline and Gantt", productA: "Timeline on the core views. Gantt is listed on Professional", productB: "Timeline is a database layout. No separate Gantt or resource chart on the pricing page", supportA: "supported", supportB: "partial", stronger: "A" },
      { feature: "Portfolio and cross-project views", productA: "Portfolio, tasks-by-user, what's done, and My Work are documented views", productB: "A projects database you design, filter, and link yourself", supportA: "supported", supportB: "partial", stronger: "A" },
      { feature: "Workload and resources", productA: "Workload and resource management on Business", productB: "No workload or capacity module on the pricing page", supportA: "supported", supportB: "none", stronger: "A" },
      { feature: "Time tracking", productA: "Timer, daily and weekly timesheets, and project time reports on Professional", productB: "No native time tracking on the pricing page. Time has to come from another tool", supportA: "supported", supportB: "none", stronger: "A" },
      { feature: "Documents and wikis", productA: "Documents, notes, and a document view inside the project tree", productB: "Nested pages, wikis, and rich blocks are the product", supportA: "partial", supportB: "supported", stronger: "B" },
      { feature: "Databases", productA: "Custom fields on Professional. This is not a relational database you design from scratch", productB: "Databases with properties, filters, relations, and multiple views of the same data", supportA: "partial", supportB: "supported", stronger: "B" },
      { feature: "Forms", productA: "Request forms on Business", productB: "Basic forms on the lower plans. Custom forms on Plus", supportA: "supported", supportB: "supported" },
      { feature: "Automations", productA: "Unlimited automations listed on Professional", productB: "Database automations are grouped with Plus on the plan table. Buttons exist on lower plans", supportA: "supported", supportB: "supported" },
      { feature: "AI", productA: "AI chat and agents listed on Business", productB: "AI trial on Free and Plus. Business includes Agent, custom agents, notetaker, and monthly credits", supportA: "partial", supportB: "supported", stronger: "B" },
      { feature: "External access", productA: "Customer portal and free customer accounts are listed with the Business CRM tools", productB: "Guests are free and can open only the pages they are invited to", supportA: "partial", supportB: "supported", stronger: "B" },
      { feature: "Security admin", productA: "Google and Apple sign-on on the lower plans. 2FA on Business. SAML, custom roles, and encryption at rest on Enterprise", productB: "SAML SSO on Business. SCIM, audit log, and advanced security on Enterprise", supportA: "partial", supportB: "partial" },
      { feature: "Mobile and desktop", productA: "iOS, Android, Windows, Mac, and Linux apps are documented", productB: "Web app plus mobile apps for pages and databases. Offline page download is described on the pricing page", supportA: "supported", supportB: "supported" },
    ],
    pricingComparison:
      "GoodDay's free plan covers a small team. Professional is $6 per user per month billed monthly or $4 billed annually. Notion's pricing page lists Plus at $10 per seat per month and Business at $20.",
    pricingComparisonParagraphs: [
      "On December 10, 2026, GoodDay's pricing page lists Free, Professional, Business, and Enterprise. The Free card is labeled for 1–10 users. The plan comparison on the same page lists a maximum of 15 seats and 1 GB of storage on Free. Professional is $6 per user per month billed monthly, or $4 billed annually, for up to 250 members, and the annual toggle is labeled as a 30% savings. Business is $10 or $7 on that same monthly and annual split, for up to 350 members. Enterprise is a quote, starting from the card's 25-user range, with unlimited members. A separate small-team annual offer is Professional at $299 per year for 10 users or $399 for 15, and Business at $499 for 10 or $599 for 15. Confirm which free-seat cap checkout enforces before you treat 10 and 15 as the same limit.",
      "Notion's pricing page lists Free at $0 per seat per month for individuals, Plus at $10 per seat per month, and Business at $20 per seat per month. Enterprise is custom. The page retrieved that day did not print a second annual dollar amount, so the examples below use those published per-seat figures. Members are billed. The FAQ says guests are free and can see only the pages they are invited to. Free workspaces can add only a limited number of blocks before an upgrade, and file uploads on Free are listed up to 5 MB with 512 MB of file storage. Plus raises file uploads and adds custom forms, charts, and the collaborative blocks called out on the plan. Business adds the agent, custom agents, meeting notes, SAML SSO, and 1,500 standard plus 500 select AI credits per seat each month. Extra credits can be purchased.",
      "A solo owner can stay on either free plan. A five-person team can stay on GoodDay Free if it fits inside the published seat cap, at $0. The same five people on Notion Plus are $50 per month at the published $10 seat price, or $100 on Business. Ten people are still inside GoodDay's 15-seat table cap, so Free can remain $0. GoodDay Professional for those ten is $60 per month billed monthly or $40 per month billed annually at the standard rates, or $299 per year on the small-team Professional offer. Notion Plus for ten is $100 per month, and Business is $200. Twenty-five people are past GoodDay's free cap and past the 15-user small-team package. GoodDay Professional is $150 per month billed monthly or $100 per month billed annually. Business, if you need workload, the portal, or AI, is $250 or $175. Notion Plus for twenty-five is $250 per month, and Business is $500. These are list prices before tax, with every person counted as a member.",
      "The cheaper seat is not the same product. GoodDay Free is the price of structured projects without Gantt, time tracking, custom fields, or automations. Professional is the price of timesheets and a Gantt chart. Business is the price of workload, the customer portal, and AI. Notion Plus is the price of a team workspace for docs and databases, not a timesheet. A team that needs logged time in Notion has to add another tool. That extra subscription is not included in the Notion figures above.",
    ],
    prosConsA: {
      pros: [
        "Projects, dependencies, and custom workflows are the default structure",
        "Free plan for a small team, with a low per-user Professional price once you need time tracking",
        "Gantt, timesheets, and workload views exist as named modules",
        "Portfolio and tasks-by-user views are built for managers watching several jobs",
        "iOS, Android, and desktop apps are documented on every tier that includes the core product",
      ],
      cons: [
        "Gantt, time tracking, automations, custom fields, and recurring items start on Professional",
        "Workload, the customer portal, finance, and AI start on Business",
        "Documents are a project view, not a company wiki you can reshape into any database",
        "The free card says 1–10 users while the comparison table lists 15 seats",
        "SAML, custom roles, and encryption at rest are Enterprise",
      ],
    },
    prosConsB: {
      pros: [
        "Pages, wikis, and databases in one workspace",
        "Timeline, board, calendar, and table are layouts of the same database",
        "Subtasks and dependencies are listed with the database features",
        "Guests can be invited to specific pages without a member seat",
        "Business includes an agent, meeting notes, and a monthly AI credit allowance",
      ],
      cons: [
        "A useful project system has to be configured from databases and templates",
        "No native time tracking or workload module on the pricing page",
        "A timeline view is not a Gantt chart with resource allocation",
        "Free workspaces hit a block limit and a 5 MB upload cap",
        "The agent and the included AI credits are on Business, at $20 per seat per month on the published page",
      ],
    },
    bestFor: [
      {
        heading: "Best for client-project delivery",
        body: "GoodDay fits an agency or a professional-services team that assigns work, tracks deadlines, and later needs time reports. Notion fits the same firm when the deliverable is the brief, the SOP, and the shared wiki, and the task list can be a database beside those pages.",
      },
      {
        heading: "Best for a company knowledge base",
        body: "Notion is the stronger home for onboarding pages, meeting notes, and procedures that link to each other. GoodDay can store documents and notes on a project. It does not replace a workspace whose job is to be the company handbook.",
      },
      {
        heading: "Best for several jobs at once",
        body: "GoodDay's nested folders, portfolio view, and Business workload view are meant for a manager looking across projects. In Notion, that view is a database you build and keep filtered. The setup is flexible. The maintenance sits with the team.",
      },
      {
        heading: "Best for a small office team in a trade",
        body: "An office that schedules internal work, callbacks, and paperwork can use GoodDay for the task tree and Notion for the how-we-do-this pages. Neither one dispatches technicians, prices a job, or runs payroll.",
      },
    ],
    alternatives: [
      { name: "ClickUp", href: getProjectManagementReviewUrl("clickup"), description: "Tasks and docs in one configurable workspace, if you want both sides of this comparison in a single product.", logoSrc: "/Logos/clickup.jpeg" },
      { name: "Asana", href: getProjectManagementReviewUrl("asana"), description: "A more familiar project tool when you want structure and do not need GoodDay's finance or CRM modules.", logoSrc: "/Logos/asuna.jpeg" },
      { name: "Trello", href: getProjectManagementReviewUrl("trello"), description: "A simple board when neither a project system nor a wiki is worth the setup.", logoSrc: "/Logos/trello.png" },
    ],
    faqs: [
      { q: "What is the difference between GoodDay and Notion?", a: "GoodDay organizes work as projects, tasks, and workflows, with time tracking and workload views on paid plans. Notion organizes work as pages and databases, so a wiki and a task tracker can be the same workspace. Choose GoodDay for delivery. Choose Notion for the knowledge base." },
      { q: "Is GoodDay better than Notion for project management?", a: "For dependencies, a nested project tree, a named next owner, Gantt planning, and timesheets, GoodDay is the more direct tool. Notion can track projects with database views, subtasks, and dependencies, and that tracker still has to be built and maintained." },
      { q: "Is Notion better than GoodDay for documentation?", a: "Yes, when the work is a wiki, SOPs, and linked pages. GoodDay includes documents and notes inside the project tree. It is not the tool you pick to build a company knowledge base." },
      { q: "Is GoodDay cheaper than Notion?", a: "A small team can pay $0 on GoodDay Free. Notion Plus is $10 per seat per month on the published pricing page, so five people are $50 and ten are $100. GoodDay Professional is $4 per user per month on annual billing, or $6 monthly, once you need time tracking and a Gantt chart. Notion Business is $20 per seat. Compare the plan that includes the features you will actually use." },
      { q: "Do GoodDay and Notion offer free plans?", a: "Yes. GoodDay's Free card is labeled for 1–10 users, and the plan comparison lists a 15-seat maximum and 1 GB of storage. Notion Free is $0 per seat and is aimed at individuals, with a block limit and 5 MB uploads. Paid features on both products start on the next tier." },
      { q: "Which platform is better for a small service business?", a: "GoodDay is the better fit when the office assigns jobs, watches deadlines, and will want timesheets. Notion is the better fit when the business is writing down how work is done and tracking a light task list beside those pages. A field team that needs dispatch and invoicing needs a different product." },
      { q: "Does GoodDay offer native time tracking?", a: "Yes, on Professional. The pricing card lists time tracking there, and the features page describes a task timer, daily and weekly timesheets, and project time reports. The free plan does not include that module." },
      { q: "Does Notion offer resource management?", a: "Notion's pricing page does not list a workload or capacity module. You can build a database of assignments and dates. That is a custom view, not the workload planner GoodDay lists on Business." },
      { q: "Which platform is easier to set up?", a: "GoodDay's new accounts include a guided introduction and an introductory tutorial, and the project tree is already the model. Notion is quick for a page or a simple database and slower when the team has to design relations, views, and automations. Neither claim is a full hands-on test of every screen." },
      { q: "Can GoodDay replace Notion?", a: "It can replace Notion's task board. It does not replace a wiki, a relational database, or a workspace of linked documents. Teams that live in Notion pages will give up that flexibility." },
      { q: "Can Notion replace GoodDay?", a: "It can replace a lightweight task list and a timeline you are willing to configure. It does not include GoodDay's timesheets, Gantt module, or Business workload view. A team that needs those will still want a project system." },
      { q: "Can a business use GoodDay and Notion together?", a: "Yes. A common split is Notion for SOPs, briefs, and meeting notes, and GoodDay for the project plan, owners, and time. They do not need to be a single system of record unless the team wants one login." },
    ],
    moreComparisons: [
      { label: "Notion vs Trello", href: getProjectManagementCompareUrl("notion-vs-trello") },
      { label: "Asana vs ClickUp", href: getProjectManagementCompareUrl("asana-vs-clickup") },
      { label: "ClickUp vs Trello", href: getProjectManagementCompareUrl("clickup-vs-trello") },
    ],
    relevantTradeLinks: [
      { label: "Notion alternatives", href: getProjectManagementAlternativeUrl("notion") },
      ...RELEVANT_LINKS,
    ],
  }),
];

const comparisons: Record<string, ComparisonTemplateProps> = Object.fromEntries(comparisonEntries);

export function getProjectManagementComparison(slug: string): ComparisonTemplateProps | null {
  return comparisons[slug] ?? null;
}

export function getProjectManagementComparisonSlugs(): string[] {
  return Object.keys(comparisons);
}

