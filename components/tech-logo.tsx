"use client";

import { useState } from "react";
import { useTheme } from "next-themes";

const slugs: Record<string, string> = {
  Python: "python",
  JavaScript: "javascript",
  SQL: "postgresql",
  C: "c",
  "C++": "cplusplus",
  HTML: "html5",
  HTML5: "html5",
  CSS: "css",
  CSS3: "css",
  Flutter: "flutter",
  pandas: "pandas",
  NumPy: "numpy",
  Matplotlib: "matplotlib",
  Seaborn: "seaborn",
  Excel: "microsoftexcel",
  "Power BI": "powerbi",
  "scikit-learn": "scikitlearn",
  "Google Maps": "googlemaps",
  Mapbox: "mapbox",
  "Firebase Realtime Database": "firebase",
  React: "react",
  "Next.js": "nextdotjs",
  "Tailwind CSS": "tailwindcss",
  Django: "django",
  "Django REST Framework": "django",
  "Django REST": "django",
  Flask: "flask",
  PostgreSQL: "postgresql",
  MySQL: "mysql",
  MongoDB: "mongodb",
  Firebase: "firebase",
  AWS: "amazonaws",
  Vercel: "vercel",
  Render: "render",
  "Machine Learning": "scikitlearn",
  Pandas: "pandas",
  "Scikit-Learn": "scikitlearn",
  LangChain: "langchain",
  RAG: "openai",
  "AI Agents": "openai",
  "AI Automation": "openai",
  Analytics: "googleanalytics",
  Git: "git",
  GitHub: "github",
  "VS Code": "visualstudiocode",
  "Cursor AI": "cursor",
  ESP32: "espressif",
  GPS: "googlemaps",
  SEO: "google",
  Cloudinary: "cloudinary",
  "Lead Generation": "hubspot",
};

const lightOnDark = new Set(["nextdotjs", "github", "vercel", "flask", "express", "githubactions"]);

export function TechLogo({ name, size = 18 }: { name: string; size?: number }) {
  const slug = slugs[name];
  const [failed, setFailed] = useState(false);
  const { resolvedTheme } = useTheme();

  if (!slug || failed) {
    return (
      <span
        className="inline-flex items-center justify-center bg-[var(--chip)] font-semibold text-[var(--mark)]"
        style={{ width: size, height: size, fontSize: size * 0.42 }}
      >
        {name.slice(0, 1)}
      </span>
    );
  }

  const color = resolvedTheme === "dark" && lightOnDark.has(slug) ? "/e7e1d6" : "";
  return (
    <img
      src={`https://cdn.simpleicons.org/${slug}${color}`}
      alt=""
      width={size}
      height={size}
      className="shrink-0"
      onError={() => setFailed(true)}
    />
  );
}

export function ProjectLogo({ title }: { title: string }) {
  return (
    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#3EC8FF]/40 bg-[#050910] text-[#3EC8FF]">
      {title === "Old Car Bazar" && (
        <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M8 28h32l-3-8a6 6 0 0 0-5.6-4H16.6A6 6 0 0 0 11 20l-3 8Z" />
          <circle cx="16" cy="32" r="3" fill="currentColor" stroke="none" />
          <circle cx="32" cy="32" r="3" fill="currentColor" stroke="none" />
          <path d="M14 20l2-5h16l2 5" />
        </svg>
      )}
      {title === "Smart Air Pollution Detection System" && (
        <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="24" cy="24" r="4" fill="currentColor" stroke="none" />
          <path d="M24 10v4M24 34v4M10 24h4M34 24h4M14 14l3 3M31 31l3 3M34 14l-3 3M17 31l-3 3" />
          <circle cx="24" cy="24" r="12" />
        </svg>
      )}
      {title === "SPARS Electric Digital Ecosystem" && (
        <svg viewBox="0 0 48 48" className="h-9 w-9" fill="currentColor">
          <path d="M26 6 12 26h10l-2 16 16-22H26l2-14Z" />
        </svg>
      )}
      {title === "AI Lead Management Assistant" && (
        <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="10" y="14" width="28" height="20" rx="6" />
          <circle cx="19" cy="24" r="2" fill="currentColor" stroke="none" />
          <circle cx="29" cy="24" r="2" fill="currentColor" stroke="none" />
          <path d="M18 30h12M24 8v6" />
        </svg>
      )}
    </div>
  );
}
