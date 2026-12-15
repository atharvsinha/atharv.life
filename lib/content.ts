// Single source of truth for every word on the site.
// Rule: everything here must match the master resume (public/Atharv_Sinha_Resume.pdf).
// Do not add numbers that are not on the resume or confirmed by Atharv.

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
  lede: "I make slow, fragile systems fast and reliable, then own them in production.",
  summary:
    "5+ years shipping B2B SaaS and consumer products in TypeScript, React, Node.js, Python and PostgreSQL, 4+ of them remote with US and UK teams.",
  reach:
    "UTC+5:30 sits between Europe and Asia-Pacific: easy overlap with Dubai, Singapore, Tokyo and Sydney, and with US mornings.",
  offClock:
    "Off the clock I'm an indie singer-songwriter and a PADI Advanced Open Water diver, usually somewhere between the mountains and the sea.",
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

export type Stat = { value: string; label: string; where: string };

export const heroStats: Stat[] = [
  { value: "2.9s → 0.4s", label: "p50 latency on recommendations", where: "Edirq" },
  { value: "2–3 min → 20–30s", label: "quote generation time", where: "InsureComp" },
  { value: "15+", label: "production integrations in 7 months", where: "Yoti" },
  { value: "45%", label: "of backend PRs on a five-engineer team", where: "Edirq" },
];

export const principles = [
  {
    title: "Plan it in writing",
    body: "A short written plan and the schema come before the code, so the team argues about the design and not the diff.",
  },
  {
    title: "Own it to production",
    body: "From the UI to the release to the 2am fix. If I shipped it, I watch it in production.",
  },
  {
    title: "Talk to the customer",
    body: "I've run discovery calls with US clients and joined customer calls with banks. Specs get better when you hear the problem first hand.",
  },
];

export type CaseStudy = {
  context: string;
  problem?: string;
  actions: string[];
  incident?: { title: string; body: string };
  results: string[];
};

export type Role = {
  id: string;
  company: string;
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
    role: "Senior Full-Stack Engineer",
    start: "2026-09",
    period: "Sep 2026 – Present",
    location: "Remote",
    about: "Social app from a San Francisco founding team of under 10 people. I owned the backend.",
    highlight: { value: "87%", label: "faster recommendations at p50" },
    bullets: [
      "Cut p50 latency 87% on recommendations (2.9s → 0.4s) and 75% on user search (1.6s → 0.4s).",
      "Took statement-timeout errors from 163 in three days to zero over the next eight weeks.",
      "Merged 236 PRs in 11 weeks, 45% of the backend team's total, including 83 database migrations.",
      "Shipped AI topic tagging on every new post, picking the model by measured test: 94% precision at about $3 a month instead of $57.",
    ],
    stack: ["TypeScript", "Bun", "Hono", "PostgreSQL", "Drizzle", "Redis", "Socket.IO", "pg-boss"],
    caseStudy: {
      context:
        "Edirq is a social app built by a small founding team in San Francisco. I joined as a contractor and owned the backend: performance, security, data modelling and new features, with five engineers shipping into the same codebase.",
      problem:
        "Recommendations took about 2.9 seconds at p50 and user search 1.6 seconds. Under load, queries were hitting Postgres statement timeouts: 163 errors in three days across search, discovery and recommendations.",
      actions: [
        "Precomputed recommendation lists in background jobs instead of building them on every request.",
        "Replaced a visibility function that made around 15 nested calls per row with a single flat query, so per-row visibility checks stopped dominating query time.",
        "Moved the API onto a shared connection pool.",
        "Tested several models for topic tagging on real posts before picking one, instead of defaulting to the biggest.",
      ],
      results: [
        "Recommendations 2.9s → 0.4s p50 (87% faster). User search 1.6s → 0.4s (75% faster).",
        "Statement timeouts: 163 errors in three days, then zero over the next eight weeks.",
        "236 merged PRs and 211 tickets in 11 weeks, 94 of them urgent or high priority.",
        "AI tagging at 94% precision for about $3 a month, against about $57 for the alternative.",
      ],
    },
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
    about: "AI evaluation work for Turing's enterprise clients.",
    highlight: { value: "99%", label: "client-rated accuracy, highest of any pod" },
    bullets: [
      "Made Pod Lead within weeks and led 4–6 engineers across time zones to 99% client-rated accuracy, the highest of any pod. Two of the engineers I mentored became leads.",
      "Wrote SQL outcome verifiers, seeded test databases and MCP tool definitions inside an agent evaluation harness, and diagnosed tool-use failures.",
    ],
    stack: ["Python", "SQL", "MCP", "Team leadership"],
  },
  {
    id: "ernest",
    company: "Ernest",
    role: "Software Engineer",
    start: "2024-06",
    end: "2024-08",
    period: "Jun – Aug 2024",
    location: "Remote",
    about: "Construction-tech platform for foremen, workers and planners, built by a team across the US, EU and APAC.",
    highlight: { value: "8 → 2", label: "clicks on a common task" },
    bullets: [
      "Rebuilt a static Gantt timeline into an interactive React and React Query flow, taking a common task from 8 clicks to 2.",
      "Cut Go API latency 50%, moving objectives into their own table with SQL migrations.",
      "Brought the objectives portal into the existing PWA with i18n for a multilingual field workforce, and contributed Go endpoints, Storybook components and code reviews.",
    ],
    stack: ["TypeScript", "React", "React Query", "Go", "SQL", "Storybook"],
  },
];

export const fullTimeRoles: Role[] = [
  {
    id: "insurecomp",
    company: "InsureComp",
    role: "Senior Software Engineer",
    start: "2023-08",
    end: "2024-06",
    period: "Aug 2023 – Jun 2024",
    location: "Bangalore",
    about: "Multi-tenant workers' compensation quoting SaaS for US PEOs.",
    highlight: { value: "20–30s", label: "quotes, down from 2–3 minutes" },
    bullets: [
      "Replaced a 2–3 minute blocking quote screen with a 20–30 second background flow and in-app notification, by co-designing the split of a monolithic calculation engine (about 46 US state-regulated formulas) into its own service.",
      "Built plug-and-play onboarding, one base app with per-client toggles. Client onboarding went from 2 months to 2 weeks, and 5 new clients signed on it.",
      "Built an async Lambda pipeline for state-aware ACORD PDFs and a two-way Salesforce integration with validation at the API.",
      "Ran discovery calls with US clients, turned loose requirements into specs, and designed role-based access for agents, carriers and underwriters.",
    ],
    stack: ["TypeScript", "React", "Node.js", "AWS Lambda", "DynamoDB", "S3", "Salesforce"],
    caseStudy: {
      context:
        "InsureComp sells a workers' compensation quoting platform to US PEOs. Every quote runs through state-regulated formulas, about 46 of them, and the platform served 6 enterprise clients, each on its own instance.",
      problem:
        "Quotes took 2–3 minutes behind a blocking loading screen. The calculation engine was one monolith on a poorly structured database, and setting up a new client took about two months.",
      actions: [
        "Co-designed, with one other engineer, the split of the calculation engine into its own service, and redesigned the DynamoDB data model as part of it.",
        "Moved quoting to a background flow with an in-app notification, so users could keep working while a quote ran.",
        "Built one base app with per-client feature toggles, so a new client became configuration instead of a fork.",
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
        "Client onboarding 2 months → 2 weeks. 5 new clients signed on the new setup.",
        "About $5,000 a year saved on CI.",
      ],
    },
  },
  {
    id: "yoti",
    company: "Yoti",
    role: "Full-Stack Software Engineer, Integrations",
    start: "2022-10",
    end: "2023-05",
    period: "Oct 2022 – May 2023",
    location: "Remote",
    about: "UK digital identity company: identity verification, age estimation and eSignatures for B2B platforms.",
    highlight: { value: "15+", label: "production integrations in 7 months" },
    bullets: [
      "As the sole developer working on integrations, shipped 15+ production integrations in 7 months, connecting Yoti IDV and eSign to Salesforce, HubSpot, Dynamics 365, Rippling, BambooHR, Stripe and more.",
      "Built 10+ workflows chaining up to 7 SaaS products, cutting manual processing 50–70%, and refined them on customer calls, including with banks.",
    ],
    stack: ["TypeScript", "Prismatic", "OAuth 2.0", "Webhooks", "Salesforce", "HubSpot"],
    caseStudy: {
      context:
        "Yoti sells identity verification, age estimation and eSignatures. Business customers wanted those inside the tools they already used: their CRM, their HR system, their payments.",
      actions: [
        "Built TypeScript components on Prismatic for an integrations marketplace, handling OAuth 2.0, webhooks and polling for each platform.",
        "Shipped one or two integrations a week: Salesforce, HubSpot, Zoho, Dynamics 365, Rippling, BambooHR, Sage, Stripe and others.",
        "Built lifecycle workflows that create, update and deactivate users across several products when a verification event fires.",
        "Joined customer calls, including with banks, to fit the workflows to how each customer actually worked.",
      ],
      results: [
        "15+ production integrations in 7 months.",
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
      "Built live classes on Agora RTC for 100+ students, with WebSocket widgets: a shared canvas, a chess board and a guitar tuner.",
      "Built a video upload pipeline on S3 and Lambda, and did Python data work for the founders' product research.",
    ],
    stack: ["React", "TypeScript", "Agora RTC", "WebSockets", "AWS S3", "Lambda", "Python"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "Go", "SQL"] },
  {
    group: "Frontend",
    items: ["React", "Next.js", "React Query", "Context API", "WebSockets", "Storybook", "shadcn/ui", "PWA"],
  },
  {
    group: "Backend",
    items: [
      "Node.js",
      "Bun",
      "Hono",
      "FastAPI",
      "Flask",
      "REST",
      "GraphQL",
      "Socket.IO",
      "pg-boss",
      "SQS",
      "RabbitMQ",
      "Multi-tenant design",
    ],
  },
  {
    group: "Data",
    items: ["PostgreSQL", "Schema design & migrations", "Row-level security", "Drizzle", "Prisma", "DynamoDB", "MongoDB", "Redis", "pgvector"],
  },
  {
    group: "Cloud & ops",
    items: ["AWS Lambda", "S3", "SQS", "SES", "Docker", "GitHub Actions", "Vercel", "OpenTelemetry", "Sentry", "PostHog"],
  },
  {
    group: "Integrations & AI",
    items: ["Stripe", "Salesforce", "HubSpot", "Prismatic", "OAuth 2.0", "Webhooks", "LLM APIs", "RAG", "LangSmith", "MCP", "Claude Code"],
  },
];

export const education = {
  degree: "B.Tech, Information Technology",
  school: "Manipal University Jaipur",
  year: "2021",
};

export const music = {
  single: "Slow September Breeze",
  spotifyEmbed: "https://open.spotify.com/embed/track/7mltFXfytq3DLrOVo4FgUY?utm_source=generator",
  blurb:
    "I write songs about things I see, thoughts I have, stories from my travels, and feelings I'm trying to keep in or let out. My debut single is out on every streaming platform.",
};

export type Postcard = {
  src: string;
  alt: string;
  place?: string;
  caption: string;
  width: number;
  height: number;
};

export const travels: Postcard[] = [
  {
    src: "/images/scuba-landscape.jpg",
    alt: "Atharv scuba diving through a school of fish",
    place: "Koh Lanta",
    caption: "PADI Advanced Open Water. Some of the quietest hours I've ever had.",
    width: 2000,
    height: 1333,
  },
  {
    src: "/images/skydiving-square.jpg",
    alt: "Tandem skydive in freefall above the clouds",
    place: "Chiang Mai",
    caption: "Stepped out of a plane at 14,000 feet. Would do it again tomorrow.",
    width: 2000,
    height: 1750,
  },
  {
    src: "/images/rainbow-waterfall.jpg",
    alt: "Atharv standing beside a tall waterfall with a faint rainbow",
    place: "North Sikkim",
    caption: "Mountain roads, mist and a waterfall with its own rainbow.",
    width: 1500,
    height: 2000,
  },
  {
    src: "/images/travel-nomadism.jpg",
    alt: "Two limestone islands rising out of calm blue water",
    caption: "Island hopping. Happiest when I'm moving.",
    width: 2000,
    height: 1500,
  },
  {
    src: "/images/scuba-portrait.jpg",
    alt: "Atharv underwater in a Santa hat, making a peace sign",
    place: "Koh Lanta",
    caption: "Dress code for a Christmas dive.",
    width: 1333,
    height: 2000,
  },
  {
    src: "/images/cubbon-library.jpg",
    alt: "Black and white photo of the State Central Library in Cubbon Park",
    place: "Bangalore",
    caption: "Slow reading days at the old library in Cubbon Park.",
    width: 768,
    height: 1024,
  },
];
