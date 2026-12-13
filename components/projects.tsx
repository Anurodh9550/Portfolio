"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, siteConfig, type ProjectCategory } from "@/lib/data";
import { SectionHeading } from "./reveal";
import { cn } from "@/lib/utils";
import { TechLogo } from "./tech-logo";

const filters: ProjectCategory[] = ["All", "ERP", "Education", "Commerce", "Community", "OTT", "Academic"];

export default function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>("All");
  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((project) => project.category === filter)),
    [filter]
  );

  return (
    <section id="projects" className="border-t border-[var(--line)] px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Projects"
            title="Selected work"
            subtitle="Company ERP first, then the live client sites from Kalpna Traders, then two college projects."
          />
          <div className="mb-8 flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={cn(
                  "border px-3 py-1.5 text-xs",
                  filter === item ? "border-[var(--mark)] bg-[var(--mark)] text-[var(--mark-ink)]" : "border-[var(--line)] text-[var(--quiet)]"
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5">
          {visible.map((project) => (
            <article key={project.title} className="panel p-6 sm:p-8">
              <p className="kicker">{project.category}</p>
              <h3 className="mt-2 font-display text-2xl font-normal text-[var(--ink)]">{project.title}</h3>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--quiet)]">{project.summary}</p>
              <p className="mt-3 text-sm text-[var(--faint)]">{project.ownership}</p>

              <div className="mt-5 grid gap-4 border-t border-[var(--line)] pt-5 sm:grid-cols-2">
                <div>
                  <p className="kicker">Problem</p>
                  <p className="mt-2 text-sm leading-6 text-[var(--quiet)]">{project.problem}</p>
                </div>
                <div>
                  <p className="kicker">What I built</p>
                  <p className="mt-2 text-sm leading-6 text-[var(--quiet)]">{project.solution}</p>
                </div>
              </div>

              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-6 text-[var(--ink)]">
                {project.results.map((result) => (
                  <li key={result}>{result}</li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="inline-flex items-center gap-1.5 border border-[var(--line)] bg-[var(--chip)] px-2.5 py-1 text-[11px] text-[var(--ink)]">
                    <TechLogo name={tag} size={13} />
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-4 text-sm">
                {project.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[var(--mark)] underline-offset-4 hover:underline">
                    {link.label} <ArrowUpRight className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>

        <a href={siteConfig.social.github} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-1 text-sm text-[var(--mark)] underline-offset-4 hover:underline">
          More code on GitHub <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
