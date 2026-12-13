"use client";

import { aboutTraits, siteConfig } from "@/lib/data";
import { SectionHeading } from "./reveal";

export default function About() {
  return (
    <section id="about" className="border-t border-[var(--line)] px-4 py-16 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <SectionHeading eyebrow="About" title="Business software, from the ERP to the public sites." subtitle={siteConfig.tagline} />
        <div>
          <p className="text-lg leading-8 text-[var(--quiet)]">{siteConfig.about}</p>
          <p className="mt-4 text-base leading-7 text-[var(--faint)]">{siteConfig.career}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {aboutTraits.map((trait) => (
              <li key={trait} className="border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--ink)]">
                {trait}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
