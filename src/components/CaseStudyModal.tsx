"use client";

import { useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import type { ProjectCaseStudy } from "@/data/projects";

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate/25 bg-surface p-6 shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate/15 pb-5">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border border-slate/20 bg-canvas p-1.5">
              <Image
                src={project.logo}
                alt={`${project.client} logo`}
                width={48}
                height={48}
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-emerald">
                <span className="font-mono">{project.id}</span>
                <span>/</span>
                <span>{project.category}</span>
                <span>/</span>
                <span>{project.deliveryHighlight}</span>
              </div>
              <h3
                id="case-study-title"
                className="mt-0.5 text-2xl font-semibold tracking-tight text-ink"
              >
                {project.client}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate/25 text-slate transition-colors duration-150 hover:border-ink hover:text-ink"
            aria-label="Close case study"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate/20 bg-canvas">
            <Image
              src={project.screenshot}
              alt={`${project.client} primary view`}
              fill
              sizes="(max-width: 640px) 100vw, 360px"
              className="object-cover object-top"
            />
          </div>
          {project.secondaryScreenshot ? (
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate/20 bg-canvas">
              <Image
                src={project.secondaryScreenshot}
                alt={`${project.client} companion interface`}
                fill
                sizes="(max-width: 640px) 100vw, 360px"
                className="object-cover object-top"
              />
            </div>
          ) : (
            <div className="flex flex-col justify-between rounded-xl border border-slate/20 bg-canvas p-5">
              <div>
                <p className="text-xs font-medium text-slate">Delivery scope</p>
                <p className="mt-1 text-base font-medium text-ink">
                  {project.scope}
                </p>
              </div>
              <div className="grid grid-cols-3 gap-3 border-t border-slate/15 pt-4">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="font-mono text-base font-medium text-ink tabular-nums">
                      {metric.value}
                    </div>
                    <div className="text-xs text-slate">{metric.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          <div className="rounded-xl border border-slate/15 bg-canvas p-4">
            <p className="font-mono text-xs font-medium text-slate">
              01 / Challenge
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink/90">
              {project.problem}
            </p>
          </div>
          <div className="rounded-xl border border-slate/15 bg-canvas p-4">
            <p className="font-mono text-xs font-medium text-emerald">
              02 / What we built
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink/90">
              {project.solution}
            </p>
          </div>
          <div className="rounded-xl border border-mint bg-mint/30 p-4">
            <p className="font-mono text-xs font-medium text-ink">
              03 / Result
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink">
              {project.outcome}
            </p>
          </div>
        </div>

        {project.testimonial && (
          <blockquote className="mt-6 rounded-xl border border-slate/20 bg-canvas p-5">
            <p className="text-sm leading-relaxed text-ink">
              &ldquo;{project.testimonial.quote}&rdquo;
            </p>
            <footer className="mt-3 text-xs font-medium text-slate">
              {project.testimonial.author} — {project.testimonial.role}
            </footer>
          </blockquote>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate/15 pt-5">
          <div className="flex flex-wrap gap-2">
            {project.features.map((feature) => (
              <span
                key={feature}
                className="rounded-md border border-slate/20 bg-canvas px-2.5 py-1 text-xs font-medium text-slate"
              >
                {feature}
              </span>
            ))}
          </div>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[10px] bg-emerald px-5 py-2.5 text-sm font-medium text-canvas transition-colors duration-150 hover:bg-emerald-hover"
          >
            Visit site
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </div>
  );
}
