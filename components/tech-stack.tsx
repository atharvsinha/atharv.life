"use client";

import { useState, useEffect, type ComponentType } from "react";
import { Cpu, Layers, GitBranch } from "lucide-react";
import { play8BitClick, play8BitHover } from "../lib/audio";

type Skill = {
  name: string;
  context: string;
};

type SkillCategory = {
  id: string;
  title: string;
  description: string;
  icon: ComponentType<any>;
  glowColor: string;
  skills: Skill[];
};

const docUrls: Record<string, string> = {
  // Full-Stack
  "Next.js (App Router)": "https://nextjs.org/docs",
  "React / TS": "https://react.dev/",
  "Python / FastAPI": "https://fastapi.tiangolo.com/",
  "Golang": "https://go.dev/doc/",
  "PostgreSQL / pgvector": "https://www.postgresql.org/docs/",
  "WebSockets & Streaming": "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API",
  "Tailwind CSS": "https://tailwindcss.com/docs",
  "Agora RTC": "https://docs.agora.io/en/",

  // Cloud
  "AWS Lambda & Serverless": "https://aws.amazon.com/lambda/",
  "Docker": "https://docs.docker.com/",
  "GitHub Actions": "https://docs.github.com/en/actions",
  "RabbitMQ & SQS": "https://www.rabbitmq.com/documentation.html",
  "Amazon DynamoDB / S3": "https://aws.amazon.com/dynamodb/",

  // Tooling
  "Cursor / Antigravity": "https://www.cursor.com/",
  "Storybook": "https://storybook.js.org/docs",
  "Async Distributed Collab": "https://about.gitlab.com/company/culture/all-remote/guide/",
  "React Query": "https://tanstack.com/query/latest",
  "Git & Version Control": "https://git-scm.com/doc",
  "Slack API": "https://api.slack.com/docs"
};

const skillCategories: SkillCategory[] = [
  {
    id: "fullstack",
    title: "Full-Stack & Backend Systems",
    description: "Building responsive frontend interfaces and high-concurrency backend APIs for production systems.",
    icon: Cpu,
    glowColor: "hover:shadow-[0_0_30px_-5px_rgba(20,184,166,0.3)] hover:border-teal-500 dark:hover:border-teal-400",
    skills: [
      { name: "Next.js (App Router)", context: "Optimized complex static/dynamic renders and route handlers." },
      { name: "React / TS", context: "Migrated class structures to hooks/context, eliminating deep prop drilling." },
      { name: "Python / FastAPI", context: "Built content-generation backends and automated form calculation services." },
      { name: "Golang", context: "Optimized backend objective data layers for Ernest portal." },
      { name: "PostgreSQL / pgvector", context: "Designed state-aware schemas and vector stores for RAG knowledge bases." },
      { name: "WebSockets & Streaming", context: "Engineered real-time channels for live data synchronization." },
      { name: "Tailwind CSS", context: "Established bespoke designs with utility rules and modern styles." },
      { name: "Agora RTC", context: "Built live video widgets (Guitar Tuner, Chord Charts) on Pixical." },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & Distributed Infra",
    description: "Scaling serverless layers, message queues, and automated deployment pipelines.",
    icon: Layers,
    glowColor: "hover:shadow-[0_0_30px_-5px_rgba(6,182,212,0.3)] hover:border-cyan-500 dark:hover:border-cyan-400",
    skills: [
      { name: "AWS Lambda & Serverless", context: "Built automated pricing tools and forms generation backends." },
      { name: "Docker", context: "Containerized environments for clean cloud provisioning and scaling." },
      { name: "GitHub Actions", context: "Authored rigid CI/CD checkflows, verifying testing coverage." },
      { name: "RabbitMQ & SQS", context: "Engineered robust event message systems for async processing." },
      { name: "Amazon DynamoDB / S3", context: "Maintained massive form repositories and state maps." },
    ],
  },
  {
    id: "workflows",
    title: "Tooling & Collaboration Matrix",
    description: "Driving product velocity using elite tools and async-first communication strategies.",
    icon: GitBranch,
    glowColor: "hover:shadow-[0_0_30px_-5px_rgba(245,158,11,0.3)] hover:border-amber-500 dark:hover:border-amber-400",
    skills: [
      { name: "Cursor / Antigravity", context: "Used for faster iteration on solo and freelance builds." },
      { name: "Storybook", context: "Constructed component visual sandboxes for design consistency." },
      { name: "Async Distributed Collab", context: "Delivered products asynchronously across 3–5 timezones." },
      { name: "React Query", context: "Optimized complex server-state caching and form invalidation." },
      { name: "Git & Version Control", context: "Managed migrations from GitLab, saving $5,000 annually." },
      { name: "Slack API", context: "Built approval workflows and content routing bots for stakeholder review." },
      { name: "Technical Translation", context: "Translated banking requisites into actionable engineering specs." },
    ],
  },
];

export default function TechStack() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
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

  return (
    <section id="skills" className="py-24 px-6 relative transition-colors duration-600">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="h-px w-8 bg-zinc-400 dark:bg-zinc-700"></span>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                Core Competence
              </span>
            </div>
            <h2 className={`text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 ${
              is80sVibe ? "font-pixel text-2xl md:text-3xl lg:text-4xl text-pink-700 dark:text-cyan-400 drop-shadow-[2px_2px_0px_rgba(0,0,0,0.15)]" : ""
            }`}>
              Skills Matrix
            </h2>
            <p className="mt-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
              A full-stack toolkit for building and scaling production systems — frontend to cloud infrastructure, with integrations and automation where they solve real problems.
            </p>
          </div>
        </div>

        {/* Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.id}
                className={`group relative p-8 transition-all duration-300 ${
                  is80sVibe
                    ? "pixel-card bg-white dark:bg-[#131625] border-3 border-zinc-900 dark:border-cyan-400 shadow-[5px_5px_0px_#121218] dark:shadow-[5px_5px_0px_#00f0ff]"
                    : `rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/40 dark:bg-[#0f0f11]/40 backdrop-blur-xs ${category.glowColor}`
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`h-8 w-8 flex items-center justify-center ${
                    is80sVibe
                      ? "border-2 border-zinc-900 dark:border-cyan-400 bg-pink-500/20 text-pink-700 dark:text-cyan-400"
                      : "rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/50 text-zinc-800 dark:text-zinc-200"
                  }`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className={`text-lg font-bold ${
                    is80sVibe ? "font-mono text-base sm:text-lg text-purple-900 dark:text-yellow-300 font-bold uppercase tracking-wider" : "text-zinc-900 dark:text-zinc-50"
                  }`}>
                    {category.title}
                  </h3>
                </div>

                <p className="text-sm text-zinc-700 dark:text-zinc-300 mb-6 leading-relaxed">
                  {category.description}
                </p>

                {/* Skill Badges */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => {
                    const isHovered = hoveredSkill === skill.name;
                    const docUrl = docUrls[skill.name];
                    const isClickable = docUrl && skill.name !== "Async Distributed Collab";

                    const badgeClass = is80sVibe
                      ? isHovered
                        ? "bg-pink-600 text-white dark:bg-cyan-400 dark:text-black border-2 border-zinc-900 font-mono text-xs sm:text-sm shadow-[2px_2px_0px_#121218] font-bold uppercase tracking-wider"
                        : "bg-zinc-100 dark:bg-zinc-900 border-2 border-zinc-900 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 font-mono text-xs sm:text-sm font-semibold shadow-[1px_1px_0px_#121218] uppercase tracking-wider"
                      : isHovered
                      ? "bg-white/80 dark:bg-zinc-900/80 border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 font-semibold"
                      : "bg-white/45 dark:bg-zinc-900/35 border-zinc-200/80 dark:border-zinc-800/80 text-zinc-650 dark:text-zinc-300";

                    const handleHover = (name: string | null) => {
                      setHoveredSkill(name);
                      if (name && is80sVibe) play8BitHover();
                    };

                    if (isClickable) {
                      return (
                        <a
                          key={skill.name}
                          href={docUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onMouseEnter={() => handleHover(skill.name)}
                          onMouseLeave={() => handleHover(null)}
                          onClick={() => is80sVibe && play8BitClick()}
                          className={`text-xs px-3 py-1.5 transition-all duration-150 flex items-center select-none cursor-pointer ${badgeClass} ${
                            !is80sVibe ? "rounded-lg border" : ""
                          }`}
                        >
                          <span>{skill.name}</span>
                          <span className={`h-1.5 w-1.5 rounded-full bg-blue-500 dark:bg-blue-400 ml-1.5 transition-all ${
                            isHovered ? "opacity-100 scale-100 animate-pulse" : "opacity-0 scale-50"
                          }`}></span>
                        </a>
                      );
                    }

                    return (
                      <span
                        key={skill.name}
                        onMouseEnter={() => handleHover(skill.name)}
                        onMouseLeave={() => handleHover(null)}
                        className={`text-xs px-3 py-1.5 transition-all duration-150 flex items-center select-none cursor-default ${badgeClass} ${
                          !is80sVibe ? "rounded-lg border" : ""
                        }`}
                      >
                        <span>{skill.name}</span>
                        <span className={`h-1.5 w-1.5 rounded-full bg-blue-500 dark:bg-blue-400 ml-1.5 transition-all ${
                          isHovered ? "opacity-100 scale-100 animate-pulse" : "opacity-0 scale-50"
                        }`}></span>
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
