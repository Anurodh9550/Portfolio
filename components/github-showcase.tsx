"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/data";
import { CursorHoverCard } from "./cursor-hover-card";
import { SectionHeading } from "./reveal";

type GithubUser = { public_repos?: number; followers?: number; following?: number };

export default function GithubShowcase() {
  const [stats, setStats] = useState<GithubUser>({});
  const user = siteConfig.githubUsername;

  useEffect(() => {
    fetch(`https://api.github.com/users/${user}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => data && setStats(data))
      .catch(() => undefined);
  }, [user]);

  const cards = [
    { label: "Public repositories", value: stats.public_repos ?? "—" },
    { label: "Followers", value: stats.followers ?? "—" },
    { label: "Following", value: stats.following ?? "—" },
  ];

  return (
    <section id="github" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="GitHub" title={`Open source activity for @${user}`} />
        <div className="mb-5 grid gap-3 sm:grid-cols-3">
          {cards.map((card) => (
            <CursorHoverCard
              key={card.label}
              title={card.label}
              description={`${card.value} ${card.label.toLowerCase()} on GitHub for @${user}.`}
              className="rounded-2xl border border-white/10 bg-[#0c1526] p-5"
            >
              <p className="font-display text-3xl text-white">{card.value}</p>
              <p className="text-sm text-slate-400">{card.label}</p>
            </CursorHoverCard>
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <img
            src={`https://github-readme-stats.vercel.app/api?username=${user}&show_icons=true&hide_border=true&title_color=ffffff&icon_color=22D3EE&text_color=CBD5E1&bg_color=121826`}
            alt="GitHub statistics for Anurodh Kumar"
            width={495}
            height={195}
            className="h-auto w-full rounded-2xl border border-white/10"
            loading="lazy"
          />
          <img
            src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${user}&layout=compact&hide_border=true&title_color=ffffff&text_color=CBD5E1&bg_color=121826`}
            alt="Most used languages on GitHub"
            width={495}
            height={195}
            className="h-auto w-full rounded-2xl border border-white/10"
            loading="lazy"
          />
        </div>
        <img
          src={`https://ghchart.rshah.org/3B82F6/${user}`}
          alt="GitHub contribution graph"
          width={720}
          height={128}
          className="mt-4 h-auto w-full rounded-2xl border border-white/10 bg-[#0A1220] p-4"
          loading="lazy"
        />
        <a href={siteConfig.social.github} target="_blank" rel="noreferrer" className="mt-6 inline-flex rounded-full bg-[#3EC8FF] px-5 py-3 text-sm font-semibold text-white">
          View GitHub Profile
        </a>
      </div>
    </section>
  );
}
