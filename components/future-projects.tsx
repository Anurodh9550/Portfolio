"use client";

import { futureProjects } from "@/lib/data";
import { Reveal, SectionHeading } from "./reveal";

export default function FutureProjects() {
  return (
    <section id="future" className="px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Roadmap"
          title="Future Projects"
          subtitle="Systems I am building next for sales, hiring, support, and company knowledge."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {futureProjects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.05}>
              <article className="rounded-3xl border border-dashed border-[#3EC8FF]/40 bg-[#3EC8FF]/5 p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#3EC8FF]">In progress</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#F8FAFC]">{project.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{project.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
