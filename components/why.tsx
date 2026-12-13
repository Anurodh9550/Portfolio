"use client";

import { whyPoints } from "@/lib/data";
import { CursorHoverCard } from "./cursor-hover-card";
import { Reveal, SectionHeading } from "./reveal";

export default function Why() {
  return (
    <section id="why" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Why work with me" title="The standard behind every engagement." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyPoints.map((point, index) => (
            <Reveal key={point.title} delay={(index % 4) * 0.04} className="h-full">
              <CursorHoverCard
                title={point.title}
                description={point.text}
                className="rounded-3xl border border-white/10 bg-[#0c1526] p-5"
              >
                <h3 className="font-display text-lg text-white">{point.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{point.text}</p>
              </CursorHoverCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
