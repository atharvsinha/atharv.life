"use client";

import { useState, useEffect, type ComponentType } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  MapPin,
  X,
  BookOpen,
  Users,
  Award,
  Zap,
  TrendingUp,
  Clock,
  Layers,
  ArrowRight,
  Target,
  FileText
} from "lucide-react";

type Highlight = {
  icon: ComponentType<any>;
  text: string;
  badge?: string;
};

type CaseStudyPhase = {
  title: string;
  details: string[];
};

type Experience = {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  asyncFriendly: boolean;
  achievements: string[]; // Shorter snap-bullet highlights shown directly on the card
  skills: string[];
  impactBadges: string[];
  highlights?: Highlight[];
  bannerGradient: string; // Dynamic branded color themes per company
  caseStudyBackground: string;
  caseStudyPhases: CaseStudyPhase[];
  caseStudyOutcomes: string[];
};

const experiences: Experience[] = [
  {
    id: "freelance",
    company: "Freelance / Independent",
    role: "Full-Stack Engineer (Freelance)",
    period: "Mar 2026 – Present",
    location: "Remote, India",
    asyncFriendly: true,
    impactBadges: ["Solo 3-4 Day Build", "RAG + Multi-LLM Backend", "Slack → Docs Automation"],
    achievements: [
      "<strong>Platform architecture</strong>: Architected an AI content-generation platform (Next.js, FastAPI) combining a pgvector RAG knowledge base with live research retrieval (Perplexity) and a configurable multi-LLM backend, evaluated via LangSmith.",
      "<strong>Workflow automation</strong>: Built a Slack-native bot routing generated content through a stakeholder approval workflow, publishing final output directly to Google Docs.",
      "<strong>Delivery</strong>: Designed, built, and delivered the entire platform solo in a 3–4 day sprint."
    ],
    skills: ["Next.js", "FastAPI", "pgvector", "RAG", "LangSmith", "Slack API"],
    highlights: [
      { icon: Zap, text: "Delivered a full RAG + multi-LLM platform solo in a 3-4 day sprint" },
      { icon: Layers, text: "Combined live research retrieval with a configurable multi-LLM backend" },
    ],
    bannerGradient: "from-violet-600 to-fuchsia-700 dark:from-violet-950/60 dark:to-fuchsia-950/40",
    caseStudyBackground: "Working independently as a freelance full-stack engineer, I was brought on to architect and build an AI-powered content generation platform from scratch — combining retrieval-augmented generation, live research capabilities, and a stakeholder approval workflow, delivered end-to-end solo.",
    caseStudyPhases: [
      {
        title: "Platform Architecture",
        details: [
          "Architected the core platform in Next.js and FastAPI, designing a pgvector-based RAG knowledge base for grounded content generation.",
          "Integrated live research retrieval via Perplexity to supplement the knowledge base with current information.",
          "Built a configurable multi-LLM backend, allowing model selection without re-architecting the pipeline."
        ]
      },
      {
        title: "Evaluation & Quality",
        details: [
          "Set up evaluation pipelines using LangSmith to track and validate output quality across LLM configurations."
        ]
      },
      {
        title: "Workflow Automation & Delivery",
        details: [
          "Built a Slack-native bot to route generated content through a stakeholder approval workflow before publishing.",
          "Automated final publishing of approved content directly to Google Docs, closing the loop from generation to delivery.",
          "Designed, built, and delivered the entire platform solo, end-to-end, in a 3–4 day sprint."
        ]
      }
    ],
    caseStudyOutcomes: [
      "Delivered a complete AI content-generation platform — architecture through deployment — solo, in 3–4 days.",
      "Built a fully automated pipeline from content generation through stakeholder approval to final publishing."
    ]
  },
  {
    id: "turing",
    company: "ServiceNow (via Turing)",
    role: "Senior Software Engineer & Technical Pod Lead",
    period: "Oct 2024 – Jan 2026",
    location: "Remote, India",
    asyncFriendly: true,
    impactBadges: ["99% Pod Accuracy", "4-6 Engineer Pod", "4-5 Time Zones"],
    achievements: [
      "<strong>Technical leadership</strong>: Fast-tracked to Pod Lead within weeks of joining, providing technical leadership and mentorship to a pod of 4-6 engineers across 4-5 time zones, reaching a 99% client-rated accuracy score on deliverables for enterprise clients ServiceNow and Microsoft.",
      "<strong>Quality engineering</strong>: Designed SQL-based outcome verifiers and structured test cases to validate system behavior against defined correctness criteria, operating within a large-scale evaluation harness used to assess production system quality.",
      "<strong>Standards & mentorship</strong>: Authored evaluation content — system prompts, tool definitions, test scenarios — and drove adoption of quality standards across the pod."
    ],
    skills: ["Python", "SQL", "System Design", "Technical Leadership", "Distributed Systems", "Quality Engineering"],
    highlights: [
      { icon: Users, text: "Led a 4-6 engineer pod across 4-5 time zones, asynchronously" },
      { icon: Award, text: "Designed SQL-based outcome verifiers within a large-scale evaluation harness", badge: "Quality Engineering" },
    ],
    bannerGradient: "from-indigo-600 to-blue-700 dark:from-indigo-950/60 dark:to-blue-950/40",
    caseStudyBackground: "I joined ServiceNow via Turing as a Senior Software Engineer and was fast-tracked to Technical Pod Lead within weeks. I led a distributed pod of 4-6 engineers across 4-5 time zones, and designed SQL-based outcome verifiers and structured test cases within a large-scale evaluation harness used to assess production system quality for enterprise clients ServiceNow and Microsoft.",
    caseStudyPhases: [
      {
        title: "Phase 1: Technical Leadership & Pod Management",
        details: [
          "Fast-tracked to Pod Lead within weeks of joining, directing a pod of 4-6 engineers across 4-5 time zones.",
          "Coordinated task delegation and reviews asynchronously, maintaining high velocity across a distributed team.",
          "Achieved a project-leading <strong>99% client-rated accuracy score</strong> on final deliverables."
        ]
      },
      {
        title: "Phase 2: Quality Engineering & Evaluation",
        details: [
          "Designed SQL-based outcome verifiers to validate system behavior against defined correctness criteria.",
          "Built structured test cases and golden-path trajectories used within a large-scale evaluation harness.",
          "Authored evaluation content — system prompts, tool definitions, and test scenarios — adopted across the pod."
        ]
      }
    ],
    caseStudyOutcomes: [
      "Led a 4-6 engineer pod across 4-5 time zones to a project-leading <strong>99% client-rated accuracy score</strong>.",
      "Designed SQL-based outcome verifiers and structured test cases within a large-scale evaluation harness.",
      "Authored evaluation content and quality standards adopted project-wide."
    ]
  },
  {
    id: "ernest",
    company: "Ernest (joinernest.com)",
    role: "Software Engineer (Contract)",
    period: "Jun 2024 – Aug 2024",
    location: "Remote",
    asyncFriendly: true,
    impactBadges: ["5 Screens → 1", "50% Latency Cut", "PWA + i18n"],
    achievements: [
      "<strong>Product delivery</strong>: Redesigned the objectives portal's project timeline into an interactive, multi-tenant graph surfacing each user's own objectives directly on hover, cutting objective lookup from 5 screens to 1.",
      "<strong>Backend architecture</strong>: Decoupled objectives out of a large, slow-to-query production table into a dedicated backend service — writing SQL migrations to support the schema split — cutting data access latency by 50% and enabling in-dashboard create/edit/delete of projects via modals.",
      "<strong>Platform work</strong>: Created Ernest's PWA and added i18n support for a multilingual workforce of foremen and workers; containerized local dev and CI workflows with Docker and Makefile-driven build scripts.",
      "<strong>Design system</strong>: Contributed reusable components to a Storybook-driven design system adopted across the engineering team."
    ],
    skills: ["TypeScript", "React", "Go", "SQL", "PWA", "Docker", "Storybook"],
    highlights: [
      { icon: TrendingUp, text: "Cut objective lookup from 5 screens to 1 via an interactive graph view" },
      { icon: Zap, text: "Cut data access latency 50% by decoupling objectives into a dedicated service" }
    ],
    bannerGradient: "from-teal-600 to-emerald-700 dark:from-teal-900/60 dark:to-emerald-900/40",
    caseStudyBackground: "I contracted as a Software Engineer at Ernest to resolve high-friction user paths in their OKR (Objectives and Key Results) platform, used daily by foremen, workers, and planners in the field. Working in a distributed remote setup, I focused on frontend redesign, backend decoupling, and internationalization for a non-desk workforce.",
    caseStudyPhases: [
      {
        title: "Objectives Portal Redesign",
        details: [
          "Redesigned the project timeline into an interactive, multi-tenant graph that surfaces each user's own objectives directly on hover.",
          "Cut objective lookup from 5 separate screens down to 1, significantly reducing time-to-find for daily users."
        ]
      },
      {
        title: "Backend Decoupling & Latency",
        details: [
          "Decoupled objectives out of a large, slow-to-query production table into a dedicated backend service.",
          "Wrote SQL migrations to support the schema split.",
          "Cut data access latency by <strong>50%</strong>, and enabled in-dashboard create/edit/delete of projects via modals."
        ]
      },
      {
        title: "PWA, i18n & Platform Work",
        details: [
          "Built Ernest's PWA and added i18n support for a multilingual workforce of foremen and workers.",
          "Containerized local dev and CI workflows with Docker and Makefile-driven build scripts.",
          "Contributed reusable components to a Storybook-driven design system adopted across the engineering team."
        ]
      }
    ],
    caseStudyOutcomes: [
      "Cut objective lookup from <strong>5 screens to 1</strong> via a redesigned, interactive timeline graph.",
      "Cut data access latency by <strong>50%</strong> by decoupling objectives into a dedicated backend service.",
      "Shipped a PWA with i18n support for a multilingual field workforce, containerized for consistent local/CI environments."
    ]
  },
  {
    id: "insurecomp",
    company: "InsureComp",
    role: "Senior Software Engineer",
    period: "Aug 2023 – Jun 2024",
    location: "Bangalore, India",
    asyncFriendly: false,
    impactBadges: ["2-3min → 20-30s", "46 State Formulas", "$5,000 Saved"],
    achievements: [
      "<strong>Systems architecture</strong>: Owned the system design to decouple a monolithic multi-tenant insurance calculation engine (46 US state-regulated formulas) into a distributed service, architecting and optimizing the underlying DynamoDB schema to support real-time quote calculation — cutting quote generation time from 2-3 minutes to 20-30 seconds and client onboarding from 2 months to 2 weeks.",
      "<strong>Reliability engineering</strong>: Added validation layers to the quote generation pipeline to catch malformed inputs (e.g. invalid FEIN numbers) before they entered calculation, preventing mid-pipeline failures and improving reliability across all 46 state-specific formulas.",
      "<strong>Frontend architecture</strong>: Architected modular client-side state (React, Context API), eliminating multi-level prop-drilling across 45-50 environment instances (dev/staging/QA/production across multiple client projects).",
      "<strong>Client leadership</strong>: Owned direct technical discovery calls with clients and business stakeholders, resolving ambiguous requirements in real time and translating them into cross-functional engineering specs, while mentoring 4+ junior developers.",
      "<strong>Infrastructure</strong>: Migrated all instances from GitLab to GitHub, redesigning CI/CD workflows, cutting operational overhead by $5,000/year."
    ],
    skills: ["TypeScript", "React", "Node.js", "DynamoDB", "Context API", "AWS", "Docker", "GitLab", "GitHub"],
    highlights: [
      { icon: Layers, text: "Architected the DynamoDB schema powering real-time quote calc, cutting quote time from 2-3 min to 20-30 sec" },
      { icon: Users, text: "Client liaison + technical lead, mentoring 4+ junior developers" }
    ],
    bannerGradient: "from-zinc-700 to-slate-800 dark:from-zinc-800/80 dark:to-slate-900/60",
    caseStudyBackground: "I was brought on as a Senior Software Engineer to overhaul InsureComp's legacy monolithic client-side application, redesign its multi-state calculation backend, and act as Technical Lead and client liaison for US banking enterprise clients.",
    caseStudyPhases: [
      {
        title: "Calculation Engine & DynamoDB Architecture",
        details: [
          "Owned the system design to decouple a monolithic multi-tenant calculation engine (46 US state-regulated formulas) into a distributed service.",
          "Architected and optimized the underlying DynamoDB schema to support real-time quote calculation.",
          "Cut quote generation time from <strong>2-3 minutes to 20-30 seconds</strong>, and client onboarding from <strong>2 months to 2 weeks</strong>."
        ]
      },
      {
        title: "Reliability & Validation",
        details: [
          "Added validation layers to the quote generation pipeline to catch malformed inputs (e.g. invalid FEIN numbers) before they entered calculation.",
          "Prevented mid-pipeline failures, improving reliability across all 46 state-specific formulas."
        ]
      },
      {
        title: "Frontend Architecture",
        details: [
          "Shifted the client-side codebase to functional React and the Context API.",
          "Eliminated multi-level prop-drilling across 45-50 environment instances spanning dev/staging/QA/production across multiple client projects."
        ]
      },
      {
        title: "Client Leadership & Infrastructure",
        details: [
          "Owned direct technical discovery calls with clients and business stakeholders, translating ambiguous requirements into cross-functional engineering specs.",
          "Mentored 4+ junior developers on the insurance backend calculation systems.",
          "Migrated all instances from GitLab to GitHub, redesigning CI/CD workflows and cutting operational overhead by $5,000/year."
        ]
      }
    ],
    caseStudyOutcomes: [
      "Cut quote generation time from <strong>2-3 minutes to 20-30 seconds</strong> via a re-architected DynamoDB-backed calculation engine.",
      "Cut client onboarding from <strong>2 months to 2 weeks</strong> via a reusable base-instance architecture.",
      "Saved <strong>$5,000/year</strong> by migrating CI/CD infrastructure from GitLab to GitHub."
    ]
  },
  {
    id: "yoti",
    company: "Yoti",
    role: "Full-Stack Software Engineer – Integrations",
    period: "Oct 2022 – May 2023",
    location: "Remote",
    asyncFriendly: true,
    impactBadges: ["15+ Integrations Shipped", "50-70% Faster Processing", "10+ Automated Workflows"],
    achievements: [
      "<strong>Integrations</strong>: Built an integrations marketplace on Prismatic iPaaS connecting Yoti's eSignature and biometric KYC/age-estimation products to enterprise B2B platforms like Stripe, HubSpot, and Salesforce, shipping 15+ production integrations.",
      "<strong>Lifecycle automation</strong>: Engineered 10+ automated user lifecycle workflows — create, update, deactivate — triggered by Yoti digital verification events and synced across HubSpot, Salesforce, Stripe, BambooHR, Rippling, and Zoho, covering onboarding, profile updates, and offboarding/deprovisioning on employee resignation.",
      "<strong>Impact</strong>: Reduced manual processing time by 50-70% across the automated lifecycle workflows."
    ],
    skills: ["Node.js", "Prismatic iPaaS", "Stripe", "eSignatures", "Biometrics", "Workflow Automation"],
    highlights: [
      { icon: Layers, text: "Shipped 15+ production integrations on Prismatic iPaaS" },
      { icon: Clock, text: "10+ automated lifecycle workflows, cutting manual processing time 50-70%" }
    ],
    bannerGradient: "from-purple-650 to-indigo-750 dark:from-purple-900/60 dark:to-indigo-900/40",
    caseStudyBackground: "I focused on accelerating adoption of Yoti's core identity products — its eSignature platform and biometric face recognition/age-estimation engine — by building automated integrations and lifecycle workflows connecting Yoti directly with enterprise HR, CRM, and payment ecosystems.",
    caseStudyPhases: [
      {
        title: "B2B Integration Marketplace",
        details: [
          "Built an integrations marketplace on Prismatic iPaaS connecting Yoti's eSignature and biometric KYC/age-estimation products to platforms including Stripe, HubSpot, and Salesforce.",
          "Shipped <strong>15+ production integrations</strong>."
        ]
      },
      {
        title: "Automated User Lifecycle Workflows",
        details: [
          "Engineered <strong>10+ automated workflows</strong> covering user create, update, and deactivate actions, triggered by Yoti digital verification events.",
          "Synced lifecycle state across HubSpot, Salesforce, Stripe, BambooHR, Rippling, and Zoho — covering onboarding, profile updates, and offboarding/deprovisioning on employee resignation."
        ]
      },
      {
        title: "Impact",
        details: [
          "Reduced manual processing time by <strong>50-70%</strong> across the automated workflows."
        ]
      }
    ],
    caseStudyOutcomes: [
      "Shipped <strong>15+ production integrations</strong> on Prismatic iPaaS.",
      "Engineered <strong>10+ automated user lifecycle workflows</strong> spanning 6 enterprise platforms.",
      "Cut manual processing time by <strong>50-70%</strong>."
    ]
  },
  {
    id: "bettered",
    company: "Better Ed Co",
    role: "Full-Stack Software Engineer",
    period: "Jan 2021 – Jun 2022",
    location: "Remote",
    asyncFriendly: false,
    impactBadges: ["100+ Students Reached", "Low-Latency Streaming", "PMF Research"],
    achievements: [
      "<strong>Product engineering</strong>: Built low-latency live classrooms with Agora RTC for real-time guitar, chess, and dance classes, reaching a global student base of 100+ students.",
      "<strong>Platform work</strong>: Built an async video feedback system for student submissions and a video upload portal (AWS S3, Lambda) for streamlined content delivery.",
      "<strong>Collaboration</strong>: Partnered with founding stakeholders and early-stage investors on product-market fit research to guide platform direction."
    ],
    skills: ["TypeScript", "React", "Agora RTC", "WebSockets", "Node.js", "AWS S3", "Lambda"],
    highlights: [
      { icon: Users, text: "Worked alongside founders and investors validating product-market fit" },
      { icon: Zap, text: "Built low-latency live classrooms reaching 100+ students globally" }
    ],
    bannerGradient: "from-rose-500 to-amber-600 dark:from-rose-950/40 dark:to-amber-950/20",
    caseStudyBackground: "I joined Better Ed Co as a Full-Stack Software Engineer, working as one of the early hires. I co-engineered their live extracurricular learning platform, focusing on real-time video delivery for a global student base, and collaborated with the founding team and investors to refine product features and market fit.",
    caseStudyPhases: [
      {
        title: "Live Classroom Infrastructure",
        details: [
          "Built low-latency live classrooms using Agora RTC for real-time guitar, chess, and dance instruction.",
          "Delivered a stable streaming experience to a global student base of <strong>100+ students</strong>."
        ]
      },
      {
        title: "Async Feedback & Content Delivery",
        details: [
          "Built an async video feedback system for student submissions.",
          "Built a video upload portal (AWS S3, Lambda) for streamlined content delivery."
        ]
      },
      {
        title: "Product & Market Research",
        details: [
          "Worked closely with founding stakeholders and early-stage investors on product-market fit research.",
          "Translated user feedback and engagement patterns into feature specifications guiding platform direction."
        ]
      }
    ],
    caseStudyOutcomes: [
      "Delivered a low-latency live classroom platform reaching <strong>100+ students</strong> globally.",
      "Shipped an async feedback and content delivery system on AWS S3/Lambda.",
      "Contributed to product-market fit research alongside founders and investors."
    ]
  },
  {
    id: "sterlite",
    company: "Sterlite Technologies",
    role: "Data Science Intern",
    period: "May 2019 – Jul 2019",
    location: "India",
    asyncFriendly: false,
    impactBadges: ["Branch-Level Incident Analysis", "Staffing Recommendations", "Pandas / Matplotlib / Seaborn"],
    achievements: [
      "<strong>Data analysis</strong>: Ingested, cleaned, and processed datasets using Pandas, Matplotlib, and Seaborn to build data classification, predictive analysis, and visual reports.",
      "<strong>Operational insight</strong>: Analyzed branch-level ticket incident data to identify regions with disproportionately high incident volume, and recommended additional manpower deployment to those regions."
    ],
    skills: ["Python", "Pandas", "Matplotlib", "Seaborn", "Data Analysis"],
    highlights: [
      { icon: TrendingUp, text: "Identified high-incident branches and recommended staffing changes from ticket data analysis" }
    ],
    bannerGradient: "from-sky-600 to-blue-800 dark:from-sky-900/60 dark:to-blue-950/40",
    caseStudyBackground: "During my internship at Sterlite Technologies, I worked with the data team to build data pipelines, classification tools, and visualizations for internal quality and operations reporting.",
    caseStudyPhases: [
      {
        title: "Data Pipelines & Classification",
        details: [
          "Built Python-based scripts using Pandas to clean and structure historical operational data.",
          "Developed classification and analysis workflows to support internal quality assessments."
        ]
      },
      {
        title: "Operational Analysis",
        details: [
          "Analyzed branch-level ticket incident data to identify regions with disproportionately high incident volume.",
          "Recommended additional manpower deployment to high-incident regions based on the analysis."
        ]
      },
      {
        title: "Reporting & Visualization",
        details: [
          "Created visual reporting templates using Matplotlib and Seaborn to communicate findings to the team."
        ]
      }
    ],
    caseStudyOutcomes: [
      "Identified high-incident branches from ticket data and recommended staffing adjustments.",
      "Delivered visualization and reporting tooling used for internal quality/operations reporting."
    ]
  }
];

export default function Resume({ onContactClick }: { onContactClick: () => void }) {
  const [activeCaseStudy, setActiveCaseStudy] = useState<Experience | null>(null);

  // Sync scroll lock when modal is active
  useEffect(() => {
    if (activeCaseStudy) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [activeCaseStudy]);

  return (
    <section id="experience" className="py-24 px-6 relative">
      {/* Ambient colorful background aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-rose-500/10 dark:bg-rose-500/6 blur-[140px] pointer-events-none -z-10"></div>

      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-px w-8 bg-zinc-400 dark:bg-zinc-700"></span>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Professional Journey
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Experience
            </h2>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl">
              5 years of building robust full-stack products, leading technical pods, and deploying async-first structures. Click any card to read the long-form case study.
            </p>
          </div>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 md:pl-8 ml-4 space-y-12">
          {experiences.map((exp, idx) => {
            const isFirst = idx === 0;
            const isLast = idx === experiences.length - 1;
            return (
              <div key={exp.id} className="relative group">
                {/* Timeline Line Segment */}
                <div
                  className={`absolute -left-[24px] md:-left-[32px] w-px bg-zinc-200 dark:bg-zinc-800 ${isFirst ? "top-[30px] bottom-0" : isLast ? "top-0 h-[30px]" : "top-0 bottom-0"
                    }`}
                />

                {/* Timeline Node dot */}
                <div
                  className="absolute -left-[32px] md:-left-[40px] top-[22px] h-4 w-4 rounded-full border-2 bg-white dark:bg-[#09090b] transition-all duration-300 border-zinc-300 dark:border-zinc-700 group-hover:border-blue-500 dark:group-hover:border-blue-400 group-hover:scale-120 group-hover:ring-4 group-hover:ring-blue-500/10 dark:group-hover:ring-blue-400/10"
                ></div>

                {/* Timeline Card */}
                <div
                  onClick={() => setActiveCaseStudy(exp)}
                  className="p-6 rounded-2xl border transition-all duration-300 bg-white/40 dark:bg-[#0f0f11]/30 backdrop-blur-xs border-zinc-200/60 dark:border-zinc-900/60 hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-md hover:scale-[1.01] cursor-pointer flex flex-col justify-between"
                >
                  {/* Card Main Info */}
                  <div>
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                            {exp.company}
                          </h3>
                          {exp.asyncFriendly && (
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                              Async-First
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-mono font-medium text-zinc-700 dark:text-zinc-300">
                          {exp.role}
                        </p>
                      </div>

                      <div className="flex flex-col md:items-end text-xs text-zinc-500 dark:text-zinc-400 font-mono gap-1">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" />
                          {exp.period}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    {/* Timeline Badges Row */}
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {exp.impactBadges.map((badge) => (
                        <span
                          key={badge}
                          className="text-[10px] font-medium font-mono px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900/80 border border-zinc-200/50 dark:border-zinc-800/80 text-zinc-600 dark:text-zinc-400"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>

                    {/* Core achievements list (Summary view directly on card) */}
                    <ul className="space-y-3 mt-6">
                      {exp.achievements.map((ach, aIdx) => (
                        <li key={aIdx} className="flex items-start gap-2.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-zinc-400 dark:bg-zinc-600 mt-2 flex-shrink-0"></span>
                          <span
                            className="text-xs text-zinc-600 dark:text-zinc-450 leading-relaxed font-normal"
                            dangerouslySetInnerHTML={{ __html: ach }}
                          />
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Visual Cue: Read Case Study Link */}
                  <div className="w-full flex items-center justify-between mt-6 pt-4 border-t border-zinc-100/50 dark:border-zinc-900/50">
                    {/* Skills utilized tag list */}
                    <div className="hidden sm:flex flex-wrap items-center gap-1.5">
                      {exp.skills.slice(0, 3).map((skill) => (
                        <span
                          key={skill}
                          className="text-[10px] text-zinc-500 dark:text-zinc-400 font-mono px-1.5 py-0.5 bg-zinc-100/50 dark:bg-zinc-900/50 rounded-sm"
                        >
                          {skill}
                        </span>
                      ))}
                      {exp.skills.length > 3 && (
                        <span className="text-[10px] text-zinc-400 font-mono">+{exp.skills.length - 3} more</span>
                      )}
                    </div>
                    <span className="flex items-center gap-1 text-xs font-mono font-bold text-blue-500 dark:text-blue-400 group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors ml-auto">
                      Read Case Study
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Education Timeline Entry */}
          <div className="relative group pt-4">
            <div className="absolute -left-[31px] md:-left-[39px] top-5 h-4 w-4 rounded-full border-2 border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#09090b]"></div>
            <div className="p-6 rounded-2xl border border-zinc-200/60 dark:border-zinc-900/60 bg-white/40 dark:bg-[#0f0f11]/30 backdrop-blur-xs">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
                    Manipal University Jaipur
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400">
                      B.Tech
                    </span>
                  </h3>
                  <p className="text-sm font-mono font-medium text-zinc-700 dark:text-zinc-300">
                    B.Tech in Information Technology
                  </p>
                </div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400 font-mono flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  2017 – 2021
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* High-Fidelity AnimatePresence Case Study Modal */}
      <AnimatePresence>
        {activeCaseStudy && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCaseStudy(null)}
              className="absolute inset-0 bg-black/60 dark:bg-black/85 backdrop-blur-xs cursor-pointer"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative w-full max-w-3xl bg-white dark:bg-[#0a0a0c] border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[85vh] animate-in fade-in duration-200"
            >
              {/* Branded Banner Header */}
              <div className={`relative h-32 bg-gradient-to-r ${activeCaseStudy.bannerGradient} flex items-end p-6 shrink-0`}>
                <div className="absolute inset-0 bg-black/15 z-0" />
                <div className="relative z-10 flex items-center gap-3.5">
                  <div className="h-12 w-12 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/20 text-white font-mono font-bold text-lg shadow-sm">
                    {activeCaseStudy.company.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg md:text-xl leading-tight">
                      {activeCaseStudy.company}
                    </h4>
                    <p className="text-white/80 text-xs md:text-sm font-mono mt-0.5 font-medium">
                      {activeCaseStudy.role}
                    </p>
                  </div>
                </div>

                {/* Close Button */}
                <button
                  onClick={() => setActiveCaseStudy(null)}
                  className="absolute top-4 right-4 p-1.5 rounded-full bg-black/25 hover:bg-black/45 text-white/95 transition-colors border border-white/10 backdrop-blur-xs cursor-pointer z-20"
                  aria-label="Close Case Study"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable Case Study Body Container */}
              <div className="p-6 md:p-8 overflow-y-auto flex-1 space-y-6 scrollbar-thin">

                {/* Meta details & Stats badges block */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl border border-zinc-150 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-950/20">
                  <div className="flex flex-col gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                    <span className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-blue-500" />
                      <strong>Period:</strong> {activeCaseStudy.period}
                    </span>
                    <span className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-blue-500" />
                      <strong>Location:</strong> {activeCaseStudy.location}
                    </span>
                  </div>

                  {/* Metric highlights */}
                  <div className="flex flex-wrap gap-2">
                    {activeCaseStudy.impactBadges.map((badge, bIdx) => (
                      <div
                        key={bIdx}
                        className="px-3 py-1.5 rounded-xl border border-blue-500/15 dark:border-blue-400/10 bg-blue-500/5 text-[10px] font-mono font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1 shadow-2xs"
                      >
                        <Zap className="h-3 w-3 shrink-0" />
                        {badge}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Project Background */}
                <div className="space-y-2.5">
                  <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4 text-zinc-500" />
                    Background & Context
                  </h5>
                  <p className="text-sm text-zinc-650 dark:text-zinc-350 leading-relaxed font-normal">
                    {activeCaseStudy.caseStudyBackground}
                  </p>
                </div>

                {/* Case Study Phases */}
                <div className="space-y-4">
                  <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 flex items-center gap-1.5">
                    <Layers className="h-4 w-4 text-zinc-500" />
                    Engineering Phases & Technical Actions
                  </h5>
                  <div className="space-y-4">
                    {activeCaseStudy.caseStudyPhases.map((phase, pIdx) => (
                      <div
                        key={pIdx}
                        className="p-4 rounded-xl border border-zinc-100 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-950/15"
                      >
                        <h6 className="text-xs font-mono font-bold text-zinc-900 dark:text-zinc-105 uppercase tracking-wide mb-2.5 flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-500"></span>
                          {phase.title}
                        </h6>
                        <ul className="space-y-2.5">
                          {phase.details.map((detail, dIdx) => (
                            <li key={dIdx} className="flex items-start gap-2.5 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                              <span className="h-1.5 w-1.5 rounded-full bg-zinc-300 dark:bg-zinc-700 mt-1.5 flex-shrink-0"></span>
                              <span dangerouslySetInnerHTML={{ __html: detail }} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Case Study Outcomes */}
                <div className="space-y-3.5">
                  <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 flex items-center gap-1.5">
                    <Target className="h-4 w-4 text-zinc-500" />
                    Key Outcomes & System Impact
                  </h5>
                  <ul className="space-y-3">
                    {activeCaseStudy.caseStudyOutcomes.map((outcome, oIdx) => (
                      <li key={oIdx} className="flex items-start gap-3 text-xs text-zinc-650 dark:text-zinc-350 leading-relaxed">
                        <span className="h-4.5 w-4.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/5 dark:text-emerald-400 flex items-center justify-center font-bold text-[9px] shrink-0 mt-0.5">
                          ✓
                        </span>
                        <span dangerouslySetInnerHTML={{ __html: outcome }} />
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack utilised row */}
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-900">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Stack:
                  </span>
                  {activeCaseStudy.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs text-zinc-700 dark:text-zinc-300 font-medium px-2 py-0.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 text-slate-700 dark:text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Integrated CTA Button to trigger Contact Flow */}
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setActiveCaseStudy(null);
                      // Slight delay to allow AnimatePresence case study modal exit before opening contact
                      setTimeout(() => {
                        onContactClick();
                      }, 250);
                    }}
                    className="w-full py-3 rounded-xl bg-zinc-950 text-white dark:bg-zinc-50 dark:text-black font-semibold hover:opacity-90 transition-opacity text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    <FileText className="h-4 w-4" />
                    Discuss this project with Atharv
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
