"use client";

import { achievements } from "@/lib/data";
import { CursorHoverCard } from "./cursor-hover-card";
import { Reveal, SectionHeading } from "./reveal";

const achievementCopy: Record<string, string> = {
  "Full Stack Development": "Interfaces, APIs and databases shipped together on live products.",
  "AI Integration": "Assistants, agents and automation added where they remove manual work.",
  "REST API Development": "Django REST endpoints for auth, listings, inquiries and dashboards.",
  "Cloud Deployment": "Releases on Vercel, Render and AWS with environment config and domains.",
  "Database Architecture": "PostgreSQL, MySQL, MongoDB and Firebase models shaped around the product.",
  "IoT Solutions": "Sensor nodes, live readings and location attached to each data point.",
  "Machine Learning Projects": "Models used for prediction, including AQI estimates from sensor data.",
  "Business Automation Systems": "Lead capture, reporting and follow-up pulled into one workflow.",
};

export default function Achievements() {
  return (
    <section id="achievements" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Proof" title="Capabilities already used on real products." />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item, index) => (
            <Reveal key={item} delay={(index % 4) * 0.04} className="h-full">
              <CursorHoverCard
                title={item}
                description={achievementCopy[item] ?? item}
                className="rounded-2xl border border-white/10 bg-[#0c1526] px-4 py-5 text-sm text-white"
              >
                {item}
              </CursorHoverCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
