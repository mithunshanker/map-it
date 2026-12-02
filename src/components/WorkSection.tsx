"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Layers } from "lucide-react";
import { PROJECTS, type ProjectCaseStudy } from "@/data/projects";
import { CaseStudyModal } from "./CaseStudyModal";

const CATEGORIES: Array<"All" | ProjectCaseStudy["category"]> = [
  "All",
  "Portals & Apps",
  "Direct Ordering",
  "Online Stores",
];

export function WorkSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [activeModalProject, setActiveModalProject] =
    useState<ProjectCaseStudy | null>(null);

  const visibleProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="work"
      className="border-b border-slate/20 bg-surface py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-xs font-medium text-emerald">
              <span className="font-mono">04</span>
              <span className="h-px w-6 border-t border-dashed border-emerald" />
              <span>Proven track record</span>
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl">
              Real websites and systems already running for clients
            </h2>
            <p className="mt-3 text-base text-slate">
              Examples of portals, ordering apps, and online stores we have
              delivered for education, food, and retail businesses.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-[10px] px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                    active
                      ? "bg-emerald text-canvas"
                      : "border border-slate/25 bg-canvas text-slate hover:border-slate/50 hover:text-ink"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-2xl border border-slate/20 bg-canvas p-5 transition-colors duration-150 hover:border-slate/45 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-slate/20 bg-surface p-1.5">
                      <Image
                        src={project.logo}
                        alt={`${project.client} logo`}
                        width={40}
                        height={40}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-ink">
                        {project.client}
                      </h3>
                      <p className="text-xs text-slate">
                        {project.category} · {project.scope}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-md bg-mint/55 px-2.5 py-1 font-mono text-xs font-medium text-ink">
                    {project.deliveryHighlight}
                  </span>
                </div>

                <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate/15 bg-surface">
                  <Image
                    src={project.screenshot}
                    alt={`${project.client} — ${project.headline}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 540px"
                    className="object-cover object-top"
                  />
                </div>

                <h4 className="mt-5 text-xl font-semibold tracking-tight text-ink">
                  {project.headline}
                </h4>

                <p className="mt-2.5 text-sm leading-relaxed text-slate">
                  {project.outcome}
                </p>

                <div className="mt-5 grid grid-cols-3 gap-3 rounded-xl border border-slate/15 bg-surface p-3.5">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <div className="font-mono text-sm font-medium text-ink tabular-nums">
                        {metric.value}
                      </div>
                      <div className="text-xs text-slate">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate/15 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.features.slice(0, 3).map((feature) => (
                    <span
                      key={feature}
                      className="rounded-md border border-slate/20 bg-surface px-2 py-0.5 text-[11px] font-medium text-slate"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveModalProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors duration-150 hover:text-emerald"
                  >
                    <Layers className="h-4 w-4 text-slate" strokeWidth={1.75} />
                    Full story
                  </button>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate/25 bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors duration-150 hover:border-emerald hover:text-emerald"
                  >
                    Visit site
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <CaseStudyModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
