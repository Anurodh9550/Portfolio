"use client";

import { motion } from "framer-motion";
import { skillCharts, techGroups } from "@/lib/data";
import { CursorHoverCard } from "./cursor-hover-card";
import { SectionHeading } from "./reveal";
import { TechLogo } from "./tech-logo";

export default function Skills() {
  return (
    <section id="stack" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Tech stack" title="Tools chosen for production work." />
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {techGroups.map((group) => (
              <CursorHoverCard
                key={group.title}
                title={group.title}
                description={group.items.join(", ")}
                className="rounded-3xl border border-white/10 bg-[#0c1526] p-5"
              >
                <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-200">{group.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#101c30] px-3 py-1.5 text-xs text-slate-200">
                      <TechLogo name={item} size={16} />
                      {item}
                    </span>
                  ))}
                </div>
              </CursorHoverCard>
            ))}
          </div>
          <CursorHoverCard
            title="Working focus"
            description="Relative depth across Python, Django, Next.js, databases, AI and cloud deployment."
            className="rounded-3xl border border-white/10 bg-[#0c1526] p-6"
          >
            <h3 className="font-display text-xl text-white">Working focus</h3>
            <p className="mt-2 text-sm text-slate-400">Relative depth across the stack I use on client and product work.</p>
            <div className="mt-6 space-y-5">
              {skillCharts.map((skill) => (
                <div key={skill.name}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-slate-200">{skill.name}</span>
                    <span className="text-slate-400">{skill.level}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-[#3EC8FF] via-cyan-300 to-[#2B6CFF]"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CursorHoverCard>
        </div>
      </div>
    </section>
  );
}
