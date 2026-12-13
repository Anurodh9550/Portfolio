"use client";

import { useState } from "react";
import { credentials } from "@/lib/data";
import { CursorHoverCard } from "./cursor-hover-card";
import { SectionHeading } from "./reveal";
import { cn } from "@/lib/utils";

const kinds = ["All", "Internship", "Certification", "Course", "Workshop"] as const;

export default function Certifications() {
  const [kind, setKind] = useState<(typeof kinds)[number]>("All");
  const items = kind === "All" ? credentials : credentials.filter((item) => item.kind === kind);

  return (
    <section id="certifications" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Credentials" title="Internships, courses, certifications and workshops." />
        <div className="mb-6 flex flex-wrap gap-2">
          {kinds.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setKind(item)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs",
                kind === item ? "border-white bg-white text-[#050910]" : "border-white/10 text-slate-300"
              )}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {items.map((item) => (
            <CursorHoverCard
              key={item.title}
              title={item.title}
              description={`${item.kind} with ${item.org}${item.period ? `, ${item.period}` : ""}.`}
              className="rounded-2xl border border-white/10 bg-[#0c1526] p-5"
            >
              <p className="text-xs uppercase tracking-[0.16em] text-cyan-200">{item.kind}</p>
              <h3 className="mt-2 font-display text-lg text-white">{item.title}</h3>
              <p className="text-sm text-slate-300">{item.org}</p>
              {item.period && <p className="mt-2 text-xs text-slate-500">{item.period}</p>}
            </CursorHoverCard>
          ))}
        </div>
      </div>
    </section>
  );
}
