"use client";

import { aboutTraits, siteConfig } from "@/lib/data";
import { CursorHoverCard } from "./cursor-hover-card";
import { Reveal, SectionHeading } from "./reveal";

const traitCopy: Record<string, string> = {
  "B.Tech Computer Science Graduate": "B.Tech CSE at Malwa Institute of Technology, Indore, from August 2021 to May 2025.",
  "Software Engineer": "Ships web products with Python, Django, Next.js and PostgreSQL.",
  "AI Enthusiast": "Builds assistants, agents, RAG flows and automation that cut manual work.",
  "Full Stack Developer": "Covers the interface, API, database and deployment in one build.",
  "Problem Solver": "Starts from the business constraint, then ships the system that fixes it.",
  "Technology Consultant": "Helps teams pick the stack, scope and path from idea to a live product.",
};

export default function About() {
  return (
    <section id="about" className="px-4 py-24 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading
          eyebrow="About"
          title="A software engineer who ships products, not slide decks."
          subtitle={siteConfig.summary}
        />
        <div>
          <Reveal>
            <p className="text-lg leading-8 text-slate-300">{siteConfig.about}</p>
          </Reveal>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {aboutTraits.map((trait, index) => (
              <Reveal key={trait} delay={index * 0.04} className="h-full">
                <CursorHoverCard
                  title={trait}
                  description={traitCopy[trait] ?? trait}
                  className="rounded-2xl border border-white/10 bg-[#0c1526] px-4 py-4 text-sm text-white"
                >
                  {trait}
                </CursorHoverCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
