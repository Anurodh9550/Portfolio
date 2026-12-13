"use client";

import { GraduationCap } from "lucide-react";
import { credentials, education } from "@/lib/data";
import { SectionHeading } from "./reveal";

const learning = credentials.filter((item) => item.kind === "Certification" || item.kind === "Course");

export default function Education() {
  return (
    <section id="education" className="border-t border-[var(--line)] px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Education"
          title="Education and certifications"
          subtitle="Degree and school first. Certification dates match the resume."
        />
        <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            {education.map((item) => (
              <article key={item.degree} className="panel p-6">
                <GraduationCap className="h-5 w-5 text-[var(--mark)]" />
                <h3 className="mt-4 font-display text-xl font-normal text-[var(--ink)]">{item.degree}</h3>
                <p className="mt-2 text-sm text-[var(--quiet)]">{item.institute}</p>
                {item.location && <p className="mt-1 text-sm text-[var(--faint)]">{item.location}</p>}
                <div className="mt-4 flex flex-wrap gap-2 text-xs">
                  <span className="border border-[var(--line)] px-3 py-1 text-[var(--quiet)]">{item.period}</span>
                  {item.score && <span className="border border-[var(--mark)] px-3 py-1 text-[var(--mark)]">{item.score}</span>}
                </div>
              </article>
            ))}
          </div>
          <div className="grid content-start gap-3 sm:grid-cols-2">
            {learning.map((item) => (
              <article key={item.title} className="panel p-5">
                <p className="kicker">{item.kind}</p>
                <h3 className="mt-2 font-display text-lg font-normal text-[var(--ink)]">{item.title}</h3>
                <p className="text-sm text-[var(--quiet)]">{item.org}</p>
                {item.period && <p className="mt-2 text-xs text-[var(--faint)]">{item.period}</p>}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
