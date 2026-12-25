// Single source of truth for every word on the site.
// Rule: everything here must match the master resume (public/Atharv_Sinha_Resume.pdf).
// Wrap a phrase in ** to highlight it (summary, travel intro and bullets only).
// Do not add numbers that are not on the resume or confirmed by Atharv.
// Confirmed by Atharv, not on the resume: Edirq ranked feed, data restore and
// Sentry; InsureComp form errors; Yoti integrations owned from ideation.

export const SITE_URL = "https://atharv.life";
export const EMAIL = "atharv.sinha27@gmail.com";
export const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent("Hi Atharv (via atharv.life)")}`;
export const RESUME_PDF = "/Atharv_Sinha_Resume.pdf";

export const profile = {
  name: "Atharv Sinha",
  title: "Senior Full-Stack Engineer",
  location: "Remote from India",
  timezone: "UTC+5:30",
  overlap: "Open to teams worldwide",
  headline: "I make slow, fragile systems fast and reliable.",
  summary:
    "In 5+ years across B2B SaaS and consumer products, I’ve turned **minutes of waiting into seconds** and **two-month client onboarding into two weeks**. I work in TypeScript, React, Node.js, Python and PostgreSQL, 4+ years of it remote with US and UK teams.",
  reach: "UTC+5:30. Easy overlap with Dubai, Singapore, Tokyo and Sydney, and with US mornings.",
  description:
    "Atharv Sinha is a senior full-stack engineer working remotely from India (UTC+5:30), open to remote roles with teams worldwide. 5+ years in TypeScript, React, Node.js, Python and PostgreSQL, owning B2B SaaS and consumer products from schema to production.",
};

export const links = {
  linkedin: "https://www.linkedin.com/in/atharvsinha",
  github: "https://github.com/atharvsinha",
  instagram: "https://instagram.com/where.is.atharv",
  spotify: "https://open.spotify.com/track/7mltFXfytq3DLrOVo4FgUY",
  appleMusic: "https://music.apple.com/in/album/slow-september-breeze-single/1842677108",
  youtube: "https://www.youtube.com/watch?v=xwflFXBKjSw",
};

// The hero plays these two load times in real time. Median time to load
// recommendations at Edirq, before and after.
export const speedDemo = {
  title: "Loading recommendations at Edirq, median time, played in real time",
  before: { label: "Before", seconds: 2.9 },
  after: { label: "After my changes", seconds: 0.4 },
};

// Selected work: led by the result. `href` opens the job (components/job-detail.tsx).
export const selectedWork: {
  company: string;
  year: string;
  result: string;
  measure: string;
  also: string;
  summary: string;
  href: string;
  cta: string;
}[] = [
  {
    company: "Edirq",
    year: "2026",
    result: "Under 3 hours",
    measure: "to restore and verify production after a data loss",
    also: "First error monitoring on the backend, with Sentry",
    summary:
      "SameGen, a social app from a San Francisco founding team. I took ownership of the backend, led its recovery when production data was lost, and set it up so the next failure raises an alert.",
    href: "/work/edirq",
    cta: "See the details",
  },
  {
    company: "InsureComp",
    year: "2023–24",
    result: "2–3 min → 20–30s",
    measure: "to generate an insurance quote",
    also: "Forms failing with errors: 10% → 0%",
    summary:
      "Quoting software for US PEOs. I co-designed the split of a monolithic calculation engine into its own service, so quotes run while people keep working.",
    href: "/work/insurecomp",
    cta: "See the case study",
  },
  {
    company: "Yoti",
    year: "2022–23",
    result: "15+ integrations",
    measure: "in production in 7 months",
    also: "Owned from ideation to production to real user feedback",
    summary:
      "Digital identity from the UK. I set the direction for integrations: which products to connect, how each workflow should run and what to build next. Then I shipped them as the only developer, and refined them on customer calls.",
    href: "/work/yoti",
    cta: "See the case study",
  },
];

export const howIWork = [
  {
    title: "Write it down first",
    body: "The plan and the schema go in writing before the code, so the team argues about the design and not the diff.",
  },
  {
    title: "Hear it first hand",
    body: "I like being on customer calls. Specs get better when the problem comes straight from the person who has it.",
  },
  {
    title: "Build what’s needed",
    body: "I bring founders targets and trade-offs, and I’ll advise against infrastructure the product doesn’t need yet.",
  },
  {
    title: "Stay after launch",
    body: "If I shipped it, I watch it in production, with alerts that tell me when something breaks.",
  },
];

export type CaseStudy = {
  context: string;
  problem?: string;
  actions: string[];
  decisions?: string[];
  incident?: { title: string; body: string };
  results: string[];
};

export type Role = {
  id: string;
  company: string;
  url?: string; // public site, linked from Experience and the case study
  role: string;
  start: string; // ISO yyyy-mm
  end?: string; // ISO yyyy-mm, omitted means present
  period: string;
  location: string;
  about: string;
  highlight: { value: string; label: string };
  bullets: string[];
  stack: string[];
  caseStudy?: CaseStudy;
};

export const contractGroup = {
  title: "Independent Software Engineer (Contract)",
  period: "Jun 2024 – Present",
  start: "2024-06",
  location: "Remote",
  about: "Contract engagements with US and UK startups and enterprises.",
};

export const contractRoles: Role[] = [
  {
    id: "edirq",
    company: "Edirq",
    url: "https://samegen.com",
    role: "Senior Full-Stack Engineer",
    start: "2026-09",
    period: "Sep 2026 – Present",
    location: "Remote",
    about: "SameGen, a social app from a San Francisco founding team. I took ownership of the existing backend.",
    highlight: { value: "95%", label: "lower cost for AI topic tagging" },
    bullets: [
      "Led recovery from a production data loss: traced the source, restored the data and verified it **in under 3 hours** from the first report, then rotated credentials the same night.",
      "Added Sentry to a backend that had no error monitoring, covering the API and both workers, so failures arrive as alerts instead of turning up in log searches.",
      "Cut people search **from 1.6s to 0.4s** and halved the ranked feed, alongside the recommendations work, by moving heavy work out of the request path.",
      "Turned the CEO’s goals into plans with targets and trade-offs, and advised against infrastructure the product didn’t need yet.",
      "Shipped AI topic tagging on every new post, choosing the model by measured test, at **about 95% lower cost**.",
    ],
    stack: ["TypeScript", "Bun", "Hono", "PostgreSQL", "Redis"],
  },
  {
    id: "nda-client",
    company: "NDA client",
    role: "Full-Stack Engineer",
    start: "2026-07",
    end: "2026-08",
    period: "Jul – Aug 2026",
    location: "Remote",
    about: "AI content platform for a client under NDA. A solo build.",
    highlight: { value: "Solo", label: "end-to-end build" },
    bullets: [
      "Built it end to end: a Next.js intake, a FastAPI backend with a pgvector knowledge base and Perplexity research, LangSmith tracing, and a Slack review step that publishes to Google Docs.",
    ],
    stack: ["Next.js", "FastAPI", "pgvector", "RAG", "LangSmith", "Slack API"],
  },
  {
    id: "turing",
    company: "Turing",
    role: "Senior Software Engineer & Pod Lead",
    start: "2024-10",
    end: "2026-01",
    period: "Oct 2024 – Jan 2026",
    location: "Remote",
    about: "AI evaluation work for Turing’s enterprise clients.",
    highlight: { value: "99%", label: "client-rated accuracy, highest of any pod" },
    bullets: [
      "Made Pod Lead within weeks and led 4–6 engineers across time zones to **99% client-rated accuracy**, the highest of any pod. Two of the engineers I mentored became leads.",
      "Wrote SQL outcome verifiers, seeded test databases and MCP tool definitions inside an agent evaluation harness, and diagnosed tool-use failures.",
    ],
    stack: ["Python", "SQL", "MCP", "Team leadership"],
  },
  {
    id: "ernest",
    company: "Ernest",
    url: "https://joinernest.com",
    role: "Software Engineer",
    start: "2024-06",
    end: "2024-08",
    period: "Jun – Aug 2024",
    location: "Remote",
    about: "Construction-tech platform for foremen, workers and planners, built by a team across the US, EU and APAC.",
    highlight: { value: "8 → 2", label: "clicks on a common task" },
    bullets: [
      "Rebuilt a static Gantt timeline into an interactive React and React Query flow, taking a common task **from 8 clicks to 2**.",
      "**Cut Go API latency 50%**, moving objectives into their own table with SQL migrations.",
      "Brought the objectives portal into the existing PWA with i18n for a multilingual field workforce, and contributed Go endpoints, Storybook components and code reviews.",
    ],
    stack: ["TypeScript", "React", "React Query", "Go", "SQL", "Storybook"],
  },
];

export const fullTimeRoles: Role[] = [
  {
    id: "insurecomp",
    company: "InsureComp",
    url: "https://www.insurecomp.com/",
    role: "Senior Software Engineer",
    start: "2023-08",
    end: "2024-06",
    period: "Aug 2023 – Jun 2024",
    location: "Bangalore",
    about: "Multi-tenant workers’ compensation quoting SaaS for US PEOs.",
    highlight: { value: "20–30s", label: "quotes, down from 2\u2060–\u20603 minutes" },
    bullets: [
      "Replaced a 2–3 minute blocking quote screen with a 20–30 second background flow and in-app notification, by co-designing the split of a monolithic calculation engine (about 46 US state-regulated formulas) into its own service.",
      "Built plug-and-play onboarding, one base app with per-client toggles. Client onboarding went from 2 months to 2 weeks, and 5 new clients signed on it.",
      "Built an async Lambda pipeline for state-aware ACORD PDFs and a two-way Salesforce integration.",
      "Took forms failing with errors from 10% to 0% by adding validation and fixed schemas to form and Salesforce data.",
      "Ran discovery calls with US clients, turned loose requirements into specs, and designed role-based access for agents, carriers and underwriters.",
    ],
    stack: ["TypeScript", "React", "Node.js", "AWS Lambda", "DynamoDB", "S3", "Salesforce"],
    caseStudy: {
      context:
        "InsureComp sells a workers’ compensation quoting platform to US PEOs. Every quote runs through state-regulated formulas, about 46 of them, and the platform served 6 enterprise clients, each on its own instance.",
      problem:
        "Quotes took 2–3 minutes behind a blocking loading screen. The calculation engine was one monolith on a poorly structured database, and setting up a new client took about two months. About 1 in 10 forms failed with an error.",
      actions: [
        "Co-designed, with one other engineer, the split of the calculation engine into its own service, and redesigned the DynamoDB data model as part of it.",
        "Moved quoting to a background flow with an in-app notification, so users could keep working while a quote ran.",
        "Built one base app with per-client feature toggles, so a new client became configuration instead of a fork.",
        "Added validation and fixed schemas for form and Salesforce data, so bad records are caught before they reach the calculation engine.",
        "Moved the frontend from class components to functional React and Context API across 45–50 environment instances.",
        "Built ACORD PDF generation on Lambda, a two-way Salesforce integration, and role-based access for agents, carriers and underwriters.",
        "Moved CI from GitLab to GitHub, cutting the per-seat cost from $23 to $4 a month, about $5,000 a year.",
        "Mentored junior engineers on the calculation backend.",
      ],
      incident: {
        title: "When it broke",
        body: "Unsanitized data coming in from Salesforce once broke production. AWS alarms caught it, and I added payload validation at the API so bad records are rejected before they reach the calculation engine.",
      },
      results: [
        "Quote time 2–3 minutes → 20–30 seconds, without blocking the user.",
        "Forms failing with errors 10% → 0%, including data coming in from Salesforce.",
        "Client onboarding 2 months → 2 weeks. 5 new clients signed on the new setup.",
        "About $5,000 a year saved on CI.",
      ],
    },
  },
  {
    id: "yoti",
    company: "Yoti",
    url: "https://www.yoti.com/integrations/",
    role: "Full-Stack Software Engineer, Integrations",
    start: "2022-10",
    end: "2023-05",
    period: "Oct 2022 – May 2023",
    location: "Remote",
    about: "UK digital identity company: identity verification, age estimation and eSignatures for B2B platforms.",
    highlight: { value: "15+", label: "production integrations in 7 months" },
    bullets: [
      "Owned integrations from ideation to production to real user feedback, shipping 15+ in 7 months as the sole developer and connecting Yoti IDV and eSign to Salesforce, HubSpot, Dynamics 365, Rippling, BambooHR, Stripe and more.",
      "Built 10+ workflows chaining up to 7 SaaS products, cutting manual processing 50–70%, and refined them on customer calls, including with banks.",
    ],
    stack: ["TypeScript", "Prismatic", "OAuth 2.0", "Webhooks", "Salesforce", "HubSpot"],
    caseStudy: {
      context:
        "Yoti sells identity verification, age estimation and eSignatures. Business customers wanted those inside the tools they already used: their CRM, their HR system, their payments. I set the direction for integrations and carried each one from ideation to production to real user feedback.",
      decisions: [
        "Which tools to connect: the B2B products that go well with Yoti’s identity checks, age estimation and eSignatures.",
        "Which other products belong in the same workflow, up to 7 in one chain.",
        "How each workflow runs: what starts it, what happens in each product, and in what order.",
      ],
      actions: [
        "Built TypeScript components on Prismatic for an integrations marketplace, handling OAuth 2.0, webhooks and polling for each platform.",
        "Shipped one or two integrations a week: Salesforce, HubSpot, Zoho, Dynamics 365, Rippling, BambooHR, Sage, Stripe and others.",
        "Built lifecycle workflows that create, update and deactivate users across several products when a verification event fires.",
        "Joined customer calls, including with banks, to fit the workflows to how each customer actually worked.",
      ],
      results: [
        "15+ integrations in production in 7 months, each owned from first idea to customer feedback.",
        "10+ workflows chaining up to 7 SaaS products.",
        "Manual processing cut 50–70%.",
      ],
    },
  },
  {
    id: "better-ed-co",
    company: "Better Ed Co",
    role: "Full-Stack Software Engineer",
    start: "2021-01",
    end: "2022-06",
    period: "Jan 2021 – Jun 2022",
    location: "Remote",
    about: "Edtech startup running live guitar, chess and dance classes. My first job.",
    highlight: { value: "100+", label: "students in live classes" },
    bullets: [
      "Built live classes on Agora RTC for **100+ students**, with WebSocket widgets: a shared canvas, a chess board and a guitar tuner.",
      "Built a video upload pipeline on S3 and Lambda, and did Python data work for the founders’ product research.",
    ],
    stack: ["React", "TypeScript", "Agora RTC", "WebSockets", "AWS S3", "Lambda", "Python"],
  },
];

// Strongest first, both the groups and the items within them. Keep it to 20–25.
export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "Python", "SQL", "Go"] },
  { group: "Backend", items: ["Node.js", "REST", "GraphQL", "FastAPI"] },
  { group: "Frontend", items: ["React", "Next.js", "React Query", "WebSockets"] },
  { group: "Data", items: ["PostgreSQL", "Schema design & migrations", "Redis", "DynamoDB"] },
  { group: "Cloud & ops", items: ["AWS (Lambda, S3, SQS)", "Docker", "GitHub Actions", "OpenTelemetry"] },
  { group: "AI & integrations", items: ["LLM APIs", "RAG", "MCP", "Salesforce"] },
];

export const education = {
  degree: "B.Tech, Information Technology",
  school: "Manipal University Jaipur",
  year: "2021",
};

export const travelTitle = "I’m happiest when I’m moving.";
export const travelIntro =
  "**Road trips across India**, backpacking somewhere new, **diving, skydiving**, hiking.";

export const music = {
  single: "Slow September Breeze",
  spotifyEmbed: "https://open.spotify.com/embed/track/7mltFXfytq3DLrOVo4FgUY?utm_source=generator",
  blurb:
    "I write songs about things I see, thoughts I have, stories from my travels, and feelings I’m trying to keep in or let out. My debut single is out on every streaming platform.",
};

export type Photo = {
  src: string;
  alt: string;
  title: string;
  caption?: string;
  width: number;
  height: number;
};

export const travels: Photo[] = [
  {
    src: "/images/scuba-landscape.jpg",
    alt: "Atharv scuba diving through a school of fish",
    title: "Koh Lanta",
    caption: "PADI Advanced Open Water. Some of the quietest hours I’ve ever had.",
    width: 2000,
    height: 1333,
  },
  {
    src: "/images/skydiving-square.jpg",
    alt: "Tandem skydive in freefall above the clouds",
    title: "Chiang Mai",
    caption: "Stepped out of a plane at 14,000 feet. Would do it again tomorrow.",
    width: 2000,
    height: 1750,
  },
  {
    src: "/images/rainbow-waterfall.jpg",
    alt: "Atharv standing beside a tall waterfall with a faint rainbow",
    title: "North Sikkim",
    caption: "Mountain roads, mist and a waterfall with its own rainbow.",
    width: 1500,
    height: 2000,
  },
  {
    src: "/images/travel-nomadism.jpg",
    alt: "Two limestone islands rising out of calm blue water",
    title: "Island hopping",
    width: 2000,
    height: 1500,
  },
  {
    src: "/images/scuba-portrait.jpg",
    alt: "Atharv underwater in a Santa hat, making a peace sign",
    title: "Koh Lanta",
    caption: "Dress code for a Christmas dive.",
    width: 1333,
    height: 2000,
  },
  {
    src: "/images/cubbon-library.jpg",
    alt: "Black and white photo of the State Central Library in Cubbon Park",
    title: "Bangalore",
    caption: "Slow reading days at the old library in Cubbon Park.",
    width: 768,
    height: 1024,
  },
];

export const allRoles = [...contractRoles, ...fullTimeRoles];
export const caseStudies = allRoles.filter((r): r is Role & { caseStudy: CaseStudy } => !!r.caseStudy);

/** Drops the ** markers that components/rich.tsx turns into highlights. */
export const plain = (text: string) => text.replaceAll("**", "");

/** "https://www.yoti.com/integrations/" → "yoti.com/integrations" */
export const prettyUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
