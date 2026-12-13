"use client";

import { siteConfig } from "@/lib/data";
import { Reveal, SectionHeading } from "./reveal";

export default function Career() {
  return (
    <section id="career" className="px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Focus" title="Career Objective" />
        <Reveal>
          <p className="max-w-3xl text-lg leading-8 text-slate-300">{siteConfig.career}</p>
        </Reveal>
      </div>
    </section>
  );
}
