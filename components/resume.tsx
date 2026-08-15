"use client";

import { useState, useEffect, type ComponentType } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  MapPin,
  X,
  Zap,
  Layers,
  ArrowRight,
  Target,
  FileText,
  TrendingUp,
  Clock,
  Users,
  BookOpen,
} from "lucide-react";
import { play8BitClick, play8BitHover } from "../lib/audio";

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
  achievements: string[];
  skills: string[];
  impactBadges: string[];
  highlights?: Highlight[];
  accentColor: string;
  caseStudyBackground: string;
  caseStudyPhases: CaseStudyPhase[];
  caseStudyOutcomes: string[];
};

const experiences: Experience[] = [
  {
    id: "freelance",
    company: "Freelance / Independent",
    role: "Full-Stack Engineer (Freelance)",
    period: "July 2026",
    location: "Remote, India",
    asyncFriendly: true,
    impactBadges: ["Solo 3-4 Day Build", "RAG + Multi-LLM Backend", "Slack → Docs Automation"],
    achievements: [
      "<strong>Platform architecture</strong>: Architected an AI content-generation platform (Next.js, FastAPI) combining a pgvector RAG knowledge base with live research retrieval (Perplexity) and a configurable multi-LLM backend, evaluated via LangSmith.",
      "<strong>Workflow automation</strong>: Built a Slack-native bot routing generated content through a stakeholder approval workflow, publishing final output directly to Google Docs.",
      "<strong>Delivery</strong>: Designed, built, and delivered the entire platform solo in a 3–4 day sprint.",
    ],
    skills: ["Next.js", "FastAPI", "pgvector", "RAG", "LangSmith", "Slack API"],
    highlights: [
      { icon: Zap, text: "Delivered a full RAG + multi-LLM platform solo in a 3-4 day sprint" },
      { icon: Layers, text: "Combined live research retrieval with a configurable multi-LLM backend" },
    ],
    accentColor: "#a855f7",
    caseStudyBackground:
      "Working independently as a freelance full-stack engineer, I was brought on to architect and build an AI-powered content generation platform from scratch — combining retrieval-augmented generation, live research capabilities, and a stakeholder approval workflow, delivered end-to-end solo.",
    caseStudyPhases: [
      {
        title: "Platform Architecture",
        details: [
          "Architected the core platform in Next.js and FastAPI, designing a pgvector-based RAG knowledge base for grounded content generation.",
          "Integrated live research retrieval via Perplexity to supplement the knowledge base with current information.",
          "Built a configurable multi-LLM backend, allowing model selection without re-architecting the pipeline.",
        ],
      },
      {
        title: "Evaluation & Quality",
        details: ["Set up evaluation pipelines using LangSmith to track and validate output quality across LLM configurations."],
      },
      {
        title: "Workflow Automation & Delivery",
        details: [
          "Built a Slack-native bot to route generated content through a stakeholder approval workflow before publishing.",
          "Automated final publishing of approved content directly to Google Docs.",
          "Designed, built, and delivered the entire platform solo, end-to-end, in a 3–4 day sprint.",
        ],
      },
    ],
    caseStudyOutcomes: [
      "Delivered a complete AI content-generation platform — architecture through deployment — solo, in 3–4 days.",
      "Built a fully automated pipeline from content generation through stakeholder approval to final publishing.",
    ],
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
      "<strong>Technical leadership</strong>: Fast-tracked to Pod Lead within weeks of joining, providing technical leadership and mentorship to a pod of 4-6 engineers across 4-5 time zones, reaching a 99% client-rated accuracy score.",
      "<strong>Quality engineering</strong>: Designed SQL-based outcome verifiers and structured test cases to validate system behavior against defined correctness criteria within a large-scale evaluation harness.",
      "<strong>Standards & mentorship</strong>: Authored evaluation content — system prompts, tool definitions, test scenarios — and drove adoption of quality standards across the pod.",
    ],
    skills: ["Python", "SQL", "System Design", "Technical Leadership", "Quality Engineering"],
    highlights: [
      { icon: Users, text: "Led a 4-6 engineer pod across 4-5 time zones, asynchronously" },
      { icon: Target, text: "Designed SQL-based outcome verifiers within a large-scale evaluation harness" },
    ],
    accentColor: "#6366f1",
    caseStudyBackground:
      "I joined ServiceNow via Turing as a Senior Software Engineer and was fast-tracked to Technical Pod Lead within weeks. I led a distributed pod of 4-6 engineers across 4-5 time zones, and designed SQL-based outcome verifiers and structured test cases within a large-scale evaluation harness used to assess production system quality for enterprise clients ServiceNow and Microsoft.",
    caseStudyPhases: [
      {
        title: "Technical Leadership & Pod Management",
        details: [
          "Fast-tracked to Pod Lead within weeks of joining, directing a pod of 4-6 engineers across 4-5 time zones.",
          "Coordinated task delegation and reviews asynchronously, maintaining high velocity across a distributed team.",
          "Achieved a project-leading 99% client-rated accuracy score on final deliverables.",
        ],
      },
      {
        title: "Quality Engineering & Evaluation",
        details: [
          "Designed SQL-based outcome verifiers to validate system behavior against defined correctness criteria.",
          "Built structured test cases and golden-path trajectories used within a large-scale evaluation harness.",
          "Authored evaluation content — system prompts, tool definitions, and test scenarios — adopted across the pod.",
        ],
      },
    ],
    caseStudyOutcomes: [
      "Led a 4-6 engineer pod across 4-5 time zones to a project-leading 99% client-rated accuracy score.",
      "Designed SQL-based outcome verifiers and structured test cases within a large-scale evaluation harness.",
      "Authored evaluation content and quality standards adopted project-wide.",
    ],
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
      "<strong>Backend architecture</strong>: Decoupled objectives into a dedicated backend service — writing SQL migrations — cutting data access latency by 50% and enabling in-dashboard create/edit/delete via modals.",
      "<strong>Platform work</strong>: Created Ernest's PWA and added i18n support for a multilingual workforce; containerized local dev and CI workflows with Docker and Makefile-driven build scripts.",
    ],
    skills: ["TypeScript", "React", "Go", "SQL", "PWA", "Docker", "Storybook"],
    highlights: [
      { icon: TrendingUp, text: "Cut objective lookup from 5 screens to 1 via an interactive graph view" },
      { icon: Zap, text: "Cut data access latency 50% by decoupling objectives into a dedicated service" },
    ],
    accentColor: "#14b8a6",
    caseStudyBackground:
      "I contracted as a Software Engineer at Ernest to resolve high-friction user paths in their OKR platform, used daily by foremen, workers, and planners in the field. Working in a distributed remote setup, I focused on frontend redesign, backend decoupling, and internationalization for a non-desk workforce.",
    caseStudyPhases: [
      {
        title: "Objectives Portal Redesign",
        details: [
          "Redesigned the project timeline into an interactive, multi-tenant graph that surfaces each user's own objectives directly on hover.",
          "Cut objective lookup from 5 separate screens down to 1, significantly reducing time-to-find for daily users.",
        ],
      },
      {
        title: "Backend Decoupling & Latency",
        details: [
          "Decoupled objectives out of a large, slow-to-query production table into a dedicated backend service.",
          "Wrote SQL migrations to support the schema split.",
          "Cut data access latency by 50%, and enabled in-dashboard create/edit/delete of projects via modals.",
        ],
      },
      {
        title: "PWA, i18n & Platform Work",
        details: [
          "Built Ernest's PWA and added i18n support for a multilingual workforce of foremen and workers.",
          "Containerized local dev and CI workflows with Docker and Makefile-driven build scripts.",
          "Contributed reusable components to a Storybook-driven design system adopted across the engineering team.",
        ],
      },
    ],
    caseStudyOutcomes: [
      "Cut objective lookup from 5 screens to 1 via a redesigned, interactive timeline graph.",
      "Cut data access latency by 50% by decoupling objectives into a dedicated backend service.",
      "Shipped a PWA with i18n support for a multilingual field workforce.",
    ],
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
      "<strong>Systems architecture</strong>: Owned the system design to decouple a monolithic multi-tenant insurance calculation engine (46 US state-regulated formulas) into a distributed service, cutting quote generation time from 2-3 minutes to 20-30 seconds.",
      "<strong>Reliability engineering</strong>: Added validation layers to catch malformed inputs before they entered calculation, preventing mid-pipeline failures across all 46 state-specific formulas.",
      "<strong>Frontend architecture</strong>: Architected modular client-side state (React, Context API), eliminating multi-level prop-drilling across 45-50 environment instances.",
      "<strong>Infrastructure</strong>: Migrated all instances from GitLab to GitHub, redesigning CI/CD workflows, cutting operational overhead by $5,000/year.",
    ],
    skills: ["TypeScript", "React", "Node.js", "DynamoDB", "Context API", "AWS", "Docker"],
    highlights: [
      { icon: Layers, text: "Architected the DynamoDB schema powering real-time quote calc, cutting quote time from 2-3 min to 20-30 sec" },
      { icon: Users, text: "Client liaison + technical lead, mentoring 4+ junior developers" },
    ],
    accentColor: "#64748b",
    caseStudyBackground:
      "I was brought on as a Senior Software Engineer to overhaul InsureComp's legacy monolithic client-side application, redesign its multi-state calculation backend, and act as Technical Lead and client liaison for US banking enterprise clients.",
    caseStudyPhases: [
      {
        title: "Calculation Engine & DynamoDB Architecture",
        details: [
          "Owned the system design to decouple a monolithic multi-tenant calculation engine (46 US state-regulated formulas) into a distributed service.",
          "Architected and optimized the underlying DynamoDB schema to support real-time quote calculation.",
          "Cut quote generation time from 2-3 minutes to 20-30 seconds, and client onboarding from 2 months to 2 weeks.",
        ],
      },
      {
        title: "Reliability & Validation",
        details: [
          "Added validation layers to the quote generation pipeline to catch malformed inputs (e.g. invalid FEIN numbers) before they entered calculation.",
          "Prevented mid-pipeline failures, improving reliability across all 46 state-specific formulas.",
        ],
      },
      {
        title: "Frontend Architecture",
        details: [
          "Shifted the client-side codebase to functional React and the Context API.",
          "Eliminated multi-level prop-drilling across 45-50 environment instances spanning dev/staging/QA/production across multiple client projects.",
        ],
      },
      {
        title: "Client Leadership & Infrastructure",
        details: [
          "Owned direct technical discovery calls with clients and business stakeholders, translating ambiguous requirements into cross-functional engineering specs.",
          "Mentored 4+ junior developers on the insurance backend calculation systems.",
          "Migrated all instances from GitLab to GitHub, redesigning CI/CD workflows and cutting operational overhead by $5,000/year.",
        ],
      },
    ],
    caseStudyOutcomes: [
      "Cut quote generation time from 2-3 minutes to 20-30 seconds via a re-architected DynamoDB-backed calculation engine.",
      "Cut client onboarding from 2 months to 2 weeks via a reusable base-instance architecture.",
      "Saved $5,000/year by migrating CI/CD infrastructure from GitLab to GitHub.",
    ],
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
      "<strong>Lifecycle automation</strong>: Engineered 10+ automated user lifecycle workflows — create, update, deactivate — triggered by Yoti digital verification events and synced across HubSpot, Salesforce, Stripe, BambooHR, Rippling, and Zoho.",
      "<strong>Impact</strong>: Reduced manual processing time by 50-70% across the automated lifecycle workflows.",
    ],
    skills: ["Node.js", "Prismatic iPaaS", "Stripe", "eSignatures", "Biometrics", "Workflow Automation"],
    highlights: [
      { icon: Layers, text: "Shipped 15+ production integrations on Prismatic iPaaS" },
      { icon: Clock, text: "10+ automated lifecycle workflows, cutting manual processing time 50-70%" },
    ],
    accentColor: "#8b5cf6",
    caseStudyBackground:
      "I focused on accelerating adoption of Yoti's core identity products — its eSignature platform and biometric face recognition/age-estimation engine — by building automated integrations and lifecycle workflows connecting Yoti directly with enterprise HR, CRM, and payment ecosystems.",
    caseStudyPhases: [
      {
        title: "B2B Integration Marketplace",
        details: [
          "Built an integrations marketplace on Prismatic iPaaS connecting Yoti's eSignature and biometric KYC/age-estimation products to platforms including Stripe, HubSpot, and Salesforce.",
          "Shipped 15+ production integrations.",
        ],
      },
      {
        title: "Automated User Lifecycle Workflows",
        details: [
          "Engineered 10+ automated workflows covering user create, update, and deactivate actions, triggered by Yoti digital verification events.",
          "Synced lifecycle state across HubSpot, Salesforce, Stripe, BambooHR, Rippling, and Zoho — covering onboarding, profile updates, and offboarding/deprovisioning.",
        ],
      },
    ],
    caseStudyOutcomes: [
      "Shipped 15+ production integrations on Prismatic iPaaS.",
      "Engineered 10+ automated user lifecycle workflows spanning 6 enterprise platforms.",
      "Cut manual processing time by 50-70%.",
    ],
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
      "<strong>Collaboration</strong>: Partnered with founding stakeholders and early-stage investors on product-market fit research to guide platform direction.",
    ],
    skills: ["TypeScript", "React", "Agora RTC", "WebSockets", "Node.js", "AWS S3", "Lambda"],
    highlights: [
      { icon: Users, text: "Worked alongside founders and investors validating product-market fit" },
      { icon: Zap, text: "Built low-latency live classrooms reaching 100+ students globally" },
    ],
    accentColor: "#f97316",
    caseStudyBackground:
      "I joined Better Ed Co as a Full-Stack Software Engineer as one of the early hires. I co-engineered their live extracurricular learning platform, focusing on real-time video delivery for a global student base, and collaborated with the founding team and investors to refine product features and market fit.",
    caseStudyPhases: [
      {
        title: "Live Classroom Infrastructure",
        details: [
          "Built low-latency live classrooms using Agora RTC for real-time guitar, chess, and dance instruction.",
          "Delivered a stable streaming experience to a global student base of 100+ students.",
        ],
      },
      {
        title: "Async Feedback & Content Delivery",
        details: [
          "Built an async video feedback system for student submissions.",
          "Built a video upload portal (AWS S3, Lambda) for streamlined content delivery.",
        ],
      },
    ],
    caseStudyOutcomes: [
      "Delivered a low-latency live classroom platform reaching 100+ students globally.",
      "Shipped an async feedback and content delivery system on AWS S3/Lambda.",
      "Contributed to product-market fit research alongside founders and investors.",
    ],
  },
  {
    id: "sterlite",
    company: "Sterlite Technologies",
    role: "Data Science Intern",
    period: "May 2019 – Jul 2019",
    location: "India",
    asyncFriendly: false,
    impactBadges: ["Branch-Level Incident Analysis", "Staffing Recommendations", "Pandas / Matplotlib"],
    achievements: [
      "<strong>Data analysis</strong>: Ingested, cleaned, and processed datasets using Pandas, Matplotlib, and Seaborn to build data classification, predictive analysis, and visual reports.",
      "<strong>Operational insight</strong>: Analyzed branch-level ticket incident data to identify regions with disproportionately high incident volume, and recommended additional manpower deployment to those regions.",
    ],
    skills: ["Python", "Pandas", "Matplotlib", "Seaborn", "Data Analysis"],
    highlights: [
      { icon: TrendingUp, text: "Identified high-incident branches and recommended staffing changes from ticket data analysis" },
    ],
    accentColor: "#0ea5e9",
    caseStudyBackground:
      "During my internship at Sterlite Technologies, I worked with the data team to build data pipelines, classification tools, and visualizations for internal quality and operations reporting.",
    caseStudyPhases: [
      {
        title: "Data Pipelines & Classification",
        details: [
          "Built Python-based scripts using Pandas to clean and structure historical operational data.",
          "Developed classification and analysis workflows to support internal quality assessments.",
        ],
      },
      {
        title: "Operational Analysis",
        details: [
          "Analyzed branch-level ticket incident data to identify regions with disproportionately high incident volume.",
          "Recommended additional manpower deployment to high-incident regions based on the analysis.",
        ],
      },
    ],
    caseStudyOutcomes: [
      "Identified high-incident branches from ticket data and recommended staffing adjustments.",
      "Delivered visualization and reporting tooling used for internal quality/operations reporting.",
    ],
  },
];

export default function Resume({ onContactClick }: { onContactClick: () => void }) {
  const [activeCaseStudy, setActiveCaseStudy] = useState<Experience | null>(null);
  const [is80sVibe, setIs80sVibe] = useState(false);

  useEffect(() => {
    const checkVibe = () => {
      setIs80sVibe(document.documentElement.classList.contains("vibe-80s"));
    };
    checkVibe();
    const observer = new MutationObserver(checkVibe);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeCaseStudy ? "hidden" : "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [activeCaseStudy]);

  return (
    <section id="experience" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="h-px w-8 bg-zinc-400 dark:bg-zinc-700" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Professional Journey
            </span>
          </div>
          <h2
            className={`font-bold tracking-tight text-zinc-900 dark:text-zinc-50 ${
              is80sVibe
                ? "font-mono text-2xl md:text-3xl lg:text-4xl uppercase tracking-wider"
                : "text-3xl md:text-4xl"
            }`}
          >
            Experience
          </h2>
          <p className="mt-4 text-sm md:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl">
            5 years of building robust full-stack products, leading technical pods, and deploying async-first structures. Click any card to read the full case study.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative pl-6 md:pl-8 ml-4 space-y-10">
          {experiences.map((exp, idx) => (
            <div key={exp.id} className="relative group">
              {/* Vertical line */}
              <div
                className="absolute -left-[24px] md:-left-[32px] w-px bg-zinc-200 dark:bg-zinc-800"
                style={{
                  top: idx === 0 ? "30px" : "0",
                  bottom: idx === experiences.length - 1 ? "auto" : "0",
                  height: idx === experiences.length - 1 ? "30px" : undefined,
                }}
              />
              {/* Node */}
              <div
                className="absolute -left-[32px] md:-left-[40px] top-[22px] h-3.5 w-3.5 rounded-full border-2 bg-white dark:bg-zinc-950 border-zinc-300 dark:border-zinc-700 group-hover:border-blue-500 transition-all"
                style={is80sVibe ? { borderRadius: 0, borderColor: exp.accentColor } : {}}
              />

              {/* Card */}
              <div
                onClick={() => {
                  if (is80sVibe) play8BitClick();
                  setActiveCaseStudy(exp);
                }}
                onMouseEnter={() => is80sVibe && play8BitHover()}
                className={`p-5 md:p-6 cursor-pointer transition-all duration-200 ${
                  is80sVibe
                    ? "bg-white dark:bg-[#11131f] border-2 border-zinc-900 dark:border-zinc-700 hover:border-pink-600 dark:hover:border-cyan-400 shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#00f0ff] hover:-translate-y-0.5"
                    : "rounded-2xl border border-zinc-200/60 dark:border-zinc-900/60 bg-white/50 dark:bg-zinc-950/30 hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-md hover:scale-[1.005]"
                }`}
              >
                {/* Card Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3
                        className={`font-bold text-zinc-900 dark:text-zinc-50 ${
                          is80sVibe ? "font-mono text-lg md:text-xl uppercase tracking-wider" : "text-base md:text-lg"
                        }`}
                      >
                        {exp.company}
                      </h3>
                      {exp.asyncFriendly && (
                        <span
                          className={`text-[10px] font-mono px-2 py-0.5 font-semibold ${
                            is80sVibe
                              ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-600"
                              : "rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400"
                          }`}
                        >
                          Async-First
                        </span>
                      )}
                    </div>
                    <p
                      className={`font-medium text-zinc-600 dark:text-zinc-400 ${
                        is80sVibe ? "font-mono text-sm md:text-base" : "text-sm font-mono"
                      }`}
                    >
                      {exp.role}
                    </p>
                  </div>
                  <div className="flex flex-col sm:items-end text-xs text-zinc-500 dark:text-zinc-500 font-mono gap-1 shrink-0">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3 w-3" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-3 w-3" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Impact badges */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {exp.impactBadges.map((badge) => (
                    <span
                      key={badge}
                      className={`text-xs font-mono px-2.5 py-1 ${
                        is80sVibe
                          ? "bg-zinc-100 dark:bg-zinc-900 border border-zinc-900 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200"
                          : "rounded-md bg-zinc-100 dark:bg-zinc-900/80 border border-zinc-200/50 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
                      }`}
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                {/* Achievements */}
                <ul className="space-y-2.5 mb-5">
                  {exp.achievements.map((ach, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-zinc-400 dark:bg-zinc-600 mt-2 shrink-0" />
                      <span
                        className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: ach }}
                      />
                    </li>
                  ))}
                </ul>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-zinc-900">
                  <div className="hidden sm:flex flex-wrap gap-1.5">
                    {exp.skills.slice(0, 4).map((skill) => (
                      <span
                        key={skill}
                        className={`text-[11px] font-mono px-2 py-0.5 ${
                          is80sVibe
                            ? "bg-zinc-200 dark:bg-zinc-900 border border-zinc-800 dark:border-zinc-700 text-zinc-800 dark:text-zinc-300"
                            : "rounded bg-zinc-100/60 dark:bg-zinc-900/50 text-zinc-500 dark:text-zinc-500"
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <span
                    className={`flex items-center gap-1 text-xs font-semibold ml-auto ${
                      is80sVibe
                        ? "font-mono text-pink-700 dark:text-cyan-400"
                        : "text-blue-500 dark:text-blue-400"
                    }`}
                  >
                    Read Case Study
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Case Study Modal ── */}
      <AnimatePresence>
        {activeCaseStudy && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCaseStudy(null)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />

            {/* Modal Panel */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className={`relative w-full max-w-2xl z-10 flex flex-col max-h-[88vh] overflow-hidden ${
                is80sVibe
                  ? "bg-[#0e1016] border-2 border-zinc-700 shadow-[0_0_40px_rgba(0,240,255,0.12)]"
                  : "bg-white dark:bg-zinc-950 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xl"
              }`}
            >
              {/* Modal Header */}
              <div
                className={`shrink-0 px-6 py-5 flex items-start justify-between gap-4 border-b ${
                  is80sVibe
                    ? "border-zinc-800 bg-zinc-950"
                    : "border-zinc-100 dark:border-zinc-900"
                }`}
              >
                <div className="flex items-start gap-4">
                  {/* Color dot / accent marker */}
                  <div
                    className={`mt-0.5 h-10 w-1.5 shrink-0 ${is80sVibe ? "" : "rounded-full"}`}
                    style={{ backgroundColor: activeCaseStudy.accentColor }}
                  />
                  <div>
                    <h3
                      className={`font-bold leading-tight ${
                        is80sVibe
                          ? "font-mono text-xl md:text-2xl text-zinc-100 uppercase tracking-wider"
                          : "text-xl text-zinc-900 dark:text-zinc-50"
                      }`}
                    >
                      {activeCaseStudy.company}
                    </h3>
                    <p className="text-sm font-mono text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {activeCaseStudy.role}
                    </p>
                    <div className="flex flex-wrap gap-3 mt-2 text-xs font-mono text-zinc-500">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3 w-3" />
                        {activeCaseStudy.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-3 w-3" />
                        {activeCaseStudy.location}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setActiveCaseStudy(null)}
                  className={`shrink-0 p-1.5 transition-colors cursor-pointer mt-0.5 ${
                    is80sVibe
                      ? "text-zinc-400 hover:text-zinc-100 border border-zinc-700 hover:border-zinc-500"
                      : "rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                  }`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-7">
                {/* Impact badges */}
                <div className="flex flex-wrap gap-2">
                  {activeCaseStudy.impactBadges.map((badge) => (
                    <span
                      key={badge}
                      className={`text-xs font-mono font-semibold px-3 py-1.5 flex items-center gap-1.5 ${
                        is80sVibe
                          ? "bg-zinc-900 border border-zinc-700 text-zinc-300"
                          : "rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
                      }`}
                    >
                      <Zap className="h-3 w-3" style={{ color: activeCaseStudy.accentColor }} />
                      {badge}
                    </span>
                  ))}
                </div>

                {/* Background */}
                <div className="space-y-2">
                  <h4
                    className={`text-xs font-mono font-bold uppercase tracking-widest flex items-center gap-2 ${
                      is80sVibe ? "text-zinc-500" : "text-zinc-400 dark:text-zinc-600"
                    }`}
                    style={{ color: is80sVibe ? activeCaseStudy.accentColor : undefined }}
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Background
                  </h4>
                  <p
                    className={`text-sm leading-relaxed ${
                      is80sVibe ? "text-zinc-300 font-mono" : "text-zinc-700 dark:text-zinc-300"
                    }`}
                  >
                    {activeCaseStudy.caseStudyBackground}
                  </p>
                </div>

                {/* Phases */}
                <div className="space-y-4">
                  <h4
                    className={`text-xs font-mono font-bold uppercase tracking-widest flex items-center gap-2 ${
                      is80sVibe ? "text-zinc-500" : "text-zinc-400 dark:text-zinc-600"
                    }`}
                    style={{ color: is80sVibe ? activeCaseStudy.accentColor : undefined }}
                  >
                    <Layers className="h-3.5 w-3.5" />
                    Engineering Breakdown
                  </h4>

                  <div className="space-y-4">
                    {activeCaseStudy.caseStudyPhases.map((phase, i) => (
                      <div
                        key={i}
                        className={`pl-4 ${
                          is80sVibe
                            ? "border-l-2 border-zinc-700"
                            : "border-l-2 border-zinc-200 dark:border-zinc-800"
                        }`}
                        style={is80sVibe ? { borderLeftColor: activeCaseStudy.accentColor + "66" } : {}}
                      >
                        <h5
                          className={`text-sm font-semibold mb-2 ${
                            is80sVibe ? "text-zinc-200 font-mono" : "text-zinc-800 dark:text-zinc-200"
                          }`}
                        >
                          {phase.title}
                        </h5>
                        <ul className="space-y-1.5">
                          {phase.details.map((detail, j) => (
                            <li
                              key={j}
                              className={`flex items-start gap-2 text-sm leading-relaxed ${
                                is80sVibe ? "text-zinc-400 font-mono" : "text-zinc-600 dark:text-zinc-400"
                              }`}
                            >
                              <span className="mt-[7px] h-1 w-1 rounded-full bg-zinc-400 shrink-0" />
                              <span dangerouslySetInnerHTML={{ __html: detail }} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Outcomes */}
                <div className="space-y-3">
                  <h4
                    className={`text-xs font-mono font-bold uppercase tracking-widest flex items-center gap-2 ${
                      is80sVibe ? "text-zinc-500" : "text-zinc-400 dark:text-zinc-600"
                    }`}
                    style={{ color: is80sVibe ? activeCaseStudy.accentColor : undefined }}
                  >
                    <Target className="h-3.5 w-3.5" />
                    Key Outcomes
                  </h4>
                  <ul className="space-y-2">
                    {activeCaseStudy.caseStudyOutcomes.map((outcome, i) => (
                      <li
                        key={i}
                        className={`flex items-start gap-3 text-sm leading-relaxed ${
                          is80sVibe ? "text-zinc-300 font-mono" : "text-zinc-700 dark:text-zinc-300"
                        }`}
                      >
                        <span
                          className={`mt-0.5 h-5 w-5 shrink-0 flex items-center justify-center text-xs font-bold ${
                            is80sVibe
                              ? "border border-emerald-700 text-emerald-400"
                              : "rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800"
                          }`}
                        >
                          ✓
                        </span>
                        <span dangerouslySetInnerHTML={{ __html: outcome }} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Modal Footer CTA */}
              <div
                className={`shrink-0 px-6 py-4 border-t ${
                  is80sVibe
                    ? "border-zinc-800 bg-zinc-950"
                    : "border-zinc-100 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-950/50"
                }`}
              >
                <button
                  onClick={() => {
                    if (is80sVibe) play8BitClick();
                    setActiveCaseStudy(null);
                    setTimeout(onContactClick, 200);
                  }}
                  className={`w-full py-2.5 text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                    is80sVibe
                      ? "font-mono border border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-cyan-500 hover:text-cyan-300"
                      : "rounded-xl bg-zinc-950 dark:bg-zinc-50 text-white dark:text-black hover:opacity-90"
                  }`}
                >
                  <FileText className="h-4 w-4" />
                  Discuss this with Atharv
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
