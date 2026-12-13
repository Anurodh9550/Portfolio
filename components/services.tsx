"use client";

import { Bot, Cloud, Database, Globe, Layers, Server, Workflow } from "lucide-react";
import { services } from "@/lib/data";
import { CursorHoverCard } from "./cursor-hover-card";
import { SectionHeading } from "./reveal";

const icons = [Layers, Server, Globe, Bot, Workflow, Database, Cloud];

export default function Services() {
  return (
    <section id="services" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Services"
          title="What I build for teams and founders."
          subtitle="From the first landing page to the API, database and the automation behind it."
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[index] ?? Layers;
            return (
              <CursorHoverCard
                key={service.title}
                title={service.title}
                description={service.points.join(", ")}
                className="rounded-3xl border border-white/10 bg-[#0c1526] p-6"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3EC8FF]/20 to-[#2B6CFF]/20 text-cyan-200">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">{service.title}</h3>
                <ul className="mt-4 space-y-2 text-sm text-slate-300">
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </CursorHoverCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
