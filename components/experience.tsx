"use client";

import { experiences } from "@/lib/data";
import { Reveal, SectionHeading } from "./reveal";

export default function Experience() {
  return (
    <section id="experience" className="border-t border-[var(--line)] px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Experience"
          title="Where I have worked"
          subtitle="Current full-time role first. Internships follow, in the words from my resume."
        />
        <div className="relative space-y-5 border-l border-[var(--line)] pl-6">
          {experiences.map((item, index) => (
            <Reveal key={`${item.role}-${item.company}`} delay={index * 0.05}>
              <article className="panel relative p-6">
                <span className="absolute -left-[31px] top-8 h-2.5 w-2.5 rounded-full bg-[var(--mark)] ring-4 ring-[var(--paper)]" />
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-display text-2xl font-normal text-[var(--ink)]">{item.role}</h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--mark)]">{item.period}</p>
                </div>
                <p className="mt-1 text-sm text-[var(--quiet)]">{item.company}</p>
                {item.summary && <p className="mt-3 text-sm leading-6 text-[var(--faint)]">{item.summary}</p>}
                <ul className="mt-4 list-disc space-y-2 pl-5">
                  {item.highlights.map((point) => (
                    <li key={point} className="text-sm leading-6 text-[var(--ink)]">
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
