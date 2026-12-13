"use client";

import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { profileFacts, siteConfig } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { TechLogo } from "@/components/tech-logo";

const stack = ["Python", "Django", "Next.js", "PostgreSQL"];

export default function Hero() {
  return (
    <section id="home" className="px-4 pb-16 pt-28 sm:px-6">
      <div className="mx-auto grid w-full max-w-6xl items-start gap-10 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="max-w-2xl">
          <p className="kicker">Open to full-time opportunities</p>
          <h1 className="mt-4 font-display text-5xl font-normal leading-[1.05] tracking-tight text-[var(--ink)] sm:text-6xl">
            {siteConfig.name}
          </h1>
          <p className="mt-4 font-display text-2xl text-[var(--mark)]">{siteConfig.role}</p>
          <p className="mt-5 max-w-xl text-base leading-7 text-[var(--quiet)] sm:text-lg">{siteConfig.headline}</p>
          <p className="mt-3 inline-flex items-center gap-2 text-sm text-[var(--faint)]">
            <MapPin className="h-4 w-4" />
            {siteConfig.location}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <a href="#projects">
                View projects <ArrowUpRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={siteConfig.resume}>
                <Download className="h-4 w-4" /> Resume
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="#contact">Contact</a>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {stack.map((item) => (
              <span key={item} className="inline-flex items-center gap-2 border border-[var(--line)] bg-[var(--chip)] px-3 py-1.5 text-xs text-[var(--ink)]">
                <TechLogo name={item} size={14} />
                {item}
              </span>
            ))}
          </div>
        </div>

        <dl className="panel divide-y divide-[var(--line)]">
          {profileFacts.map((fact) => (
            <div key={fact.label} className="px-5 py-4">
              <dt className="kicker">{fact.label}</dt>
              <dd className="mt-1 text-sm text-[var(--ink)]">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
