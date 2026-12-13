"use client";

import { experiences } from "@/lib/data";
import { Reveal, SectionHeading } from "./reveal";

export default function Experience() {
  return (
    <section id="experience" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Work" title="Experience" subtitle="A timeline of internships and hands-on engineering work." />
        <div className="relative space-y-6 border-l border-[#3EC8FF]/40 pl-6">
          {experiences.map((item, index) => (
            <Reveal key={item.company} delay={index * 0.08}>
              <article className="relative rounded-3xl border border-white/10 bg-[#1E293B]/80 p-6">
                <span className="absolute -left-[31px] top-7 h-3 w-3 rounded-full bg-[#3EC8FF] ring-4 ring-[#0F172A]" />
                <p className="text-xs font-semibold uppercase tracking-wider text-[#3EC8FF]">
                  {item.period}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#F8FAFC]">
                  {item.role}
                </h3>
                <p className="text-sm text-slate-300">{item.company}</p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {item.highlights.map((point) => (
                    <li key={point} className="text-sm text-slate-300">
                      • {point}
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
