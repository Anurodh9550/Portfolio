"use client";

import { processSteps } from "@/lib/data";
import { CursorHoverCard } from "./cursor-hover-card";
import { Reveal, SectionHeading } from "./reveal";

export default function Process() {
  return (
    <section id="process" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Work process" title="A clear path from brief to a live product." />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, index) => (
            <Reveal key={step.step} delay={index * 0.05} className="h-full">
              <CursorHoverCard
                title={step.title}
                description={step.text}
                className="rounded-3xl border border-white/10 bg-[#0c1526] p-6"
              >
                <p className="font-display text-3xl text-[#2B6CFF]">{step.step}</p>
                <h3 className="mt-3 font-display text-xl text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{step.text}</p>
              </CursorHoverCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
