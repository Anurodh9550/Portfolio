"use client";

import { aiServices, aiStack } from "@/lib/data";
import { Reveal, SectionHeading } from "./reveal";

export default function AiExpertise() {
  return (
    <section id="ai" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Specialization"
          title="AI & Automation Expertise"
          subtitle="I design assistants and agents that qualify leads, support customers, and automate repetitive business work."
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {aiServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={(index % 5) * 0.04}>
                <div className="h-full rounded-2xl border border-white/10 bg-[#1E293B]/80 p-4 transition hover:-translate-y-1 hover:border-[#3EC8FF]/50">
                  <Icon className="mb-3 h-5 w-5 text-[#3EC8FF]" />
                  <p className="text-sm font-medium text-[#F8FAFC]">{service.title}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="mt-8">
          <div className="rounded-3xl border border-white/10 bg-[#0F172A]/60 p-6">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
              Technology Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {aiStack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#3EC8FF]/30 bg-[#3EC8FF]/10 px-3 py-1 text-xs text-[#DBEAFE]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
