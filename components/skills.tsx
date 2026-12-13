"use client";

import { exposure, learningNote, techGroups } from "@/lib/data";
import { SectionHeading } from "./reveal";
import { TechLogo } from "./tech-logo";

export default function Skills() {
  return (
    <section id="stack" className="border-t border-[var(--line)] px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="Technical skills"
          subtitle="Same groups as on my resume. The lower row is extra data, IoT and mobile work, not the day-to-day ERP stack."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {techGroups.map((group) => (
            <article key={group.title} className="panel p-5">
              <h3 className="kicker">{group.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="inline-flex items-center gap-2 border border-[var(--line)] bg-[var(--chip)] px-3 py-1.5 text-xs text-[var(--ink)]">
                    <TechLogo name={item} size={16} />
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {exposure.map((group) => (
            <article key={group.title} className="panel p-5">
              <h3 className="kicker">{group.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="inline-flex items-center gap-2 border border-[var(--line)] bg-[var(--chip)] px-3 py-1.5 text-xs text-[var(--ink)]">
                    <TechLogo name={item} size={16} />
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 text-sm leading-6 text-[var(--faint)]">{learningNote}</p>
      </div>
    </section>
  );
}
