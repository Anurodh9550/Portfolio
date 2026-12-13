"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, type ProjectCategory } from "@/lib/data";
import { CursorHoverCard } from "./cursor-hover-card";
import { SectionHeading } from "./reveal";
import { cn } from "@/lib/utils";
import { ProjectLogo, TechLogo } from "./tech-logo";

const filters: ProjectCategory[] = ["All", "Marketplace", "IoT", "Business", "AI"];

export default function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>("All");
  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((project) => project.category === filter)),
    [filter]
  );

  return (
    <section id="projects" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Selected work"
            title="Projects with a problem, a build and a result."
            subtitle="Case studies from marketplaces, IoT, EV operations and AI workflows."
          />
          <div className="mb-10 flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs",
                  filter === item ? "border-[#3EC8FF] bg-[#3EC8FF] text-white" : "border-white/10 text-slate-300"
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-5">
          {visible.map((project) => (
            <CursorHoverCard
              key={project.title}
              title={project.title}
              description={project.summary}
              details={[
                { label: "Problem", text: project.problem },
                { label: "Solution", text: project.solution },
              ]}
              className="grid overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0c1526] lg:grid-cols-[0.9fr_1.1fr]"
            >
              <div className="relative min-h-[240px] bg-[#050910] p-6">
                <div className="absolute inset-6 rounded-2xl border border-white/10 bg-gradient-to-br from-[#3EC8FF]/20 via-[#050910] to-[#2B6CFF]/20 p-4">
                  <div className="mb-4 flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-white/30" />
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                    <span className="h-2 w-2 rounded-full bg-white/10" />
                  </div>
                  <ProjectLogo title={project.title} />
                  <p className="mt-4 font-display text-2xl text-white">{project.title}</p>
                  <p className="mt-2 max-w-xs text-sm text-slate-300">{project.summary}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2 py-1.5 text-[11px] text-slate-200">
                        <TechLogo name={tag} size={14} />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">{project.category}</p>
                <h3 className="mt-2 font-display text-2xl text-white">{project.title}</h3>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-500">Problem</p>
                    <p className="mt-1 text-sm leading-6 text-slate-300">{project.problem}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-500">Solution</p>
                    <p className="mt-1 text-sm leading-6 text-slate-300">{project.solution}</p>
                  </div>
                </div>
                <ul className="mt-4 space-y-1 text-sm text-slate-300">
                  {project.results.map((result) => (
                    <li key={result}>• {result}</li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-slate-200">
                      <TechLogo name={tag} size={13} />
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3 text-sm">
                  {project.href && (
                    <a href={project.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-cyan-200 hover:text-white">
                      Live Demo <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-slate-300 hover:text-white">
                    GitHub <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </CursorHoverCard>
          ))}
        </div>
      </div>
    </section>
  );
}
