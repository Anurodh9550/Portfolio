import type { Metadata } from "next";
import { credentials, education, experiences, exposure, learningNote, projects, siteConfig, techGroups } from "@/lib/data";

export const metadata: Metadata = {
  title: "Resume | Anurodh Kumar",
  description: "Resume of Anurodh Kumar, Python Full Stack Developer at Kalpna Traders.",
};

const jobs = experiences.filter((item) => item.type === "job");
const internships = experiences.filter((item) => item.type === "internship");
const clientWork = projects.filter((project) => project.category !== "Academic");
const academic = projects.filter((project) => project.category === "Academic");

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-[#eef2f6] px-4 py-8 text-slate-900 print:bg-white print:px-0 print:py-0">
      <style>{`
        @media print {
          @page { margin: 12mm; }
          a { color: inherit; text-decoration: none; }
        }
      `}</style>
      <div className="mx-auto mb-4 flex max-w-3xl items-center justify-between gap-4 print:hidden">
        <a href="/" className="text-sm font-medium text-slate-600 hover:text-slate-900">
          Back to portfolio
        </a>
        <p className="text-sm text-slate-500">Print this page and choose Save as PDF.</p>
      </div>

      <article className="mx-auto max-w-3xl bg-white px-8 py-10 shadow-sm print:max-w-none print:px-0 print:py-0 print:shadow-none">
        <header className="border-b border-slate-200 pb-4">
          <h1 className="font-display text-3xl font-semibold tracking-tight">{siteConfig.name}</h1>
          <p className="mt-1 text-sm font-semibold uppercase tracking-[0.14em] text-slate-600">{siteConfig.role}</p>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            {siteConfig.location}
            <br />
            <a href="tel:+919135895389">{siteConfig.phone}</a>
            {" | "}
            <a href={siteConfig.social.email}>{siteConfig.email}</a>
            <br />
            <a href={siteConfig.social.github}>github.com/Anurodh9550</a>
            {" | "}
            <a href="/">Portfolio</a>
          </p>
        </header>

        <section className="mt-5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Professional summary</h2>
          <p className="mt-2 text-sm leading-6 text-slate-700">{siteConfig.about}</p>
        </section>

        <section className="mt-5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Technical skills</h2>
          <dl className="mt-2 space-y-1 text-sm leading-6 text-slate-700">
            {techGroups.map((group) => (
              <div key={group.title} className="grid gap-1 sm:grid-cols-[9.5rem_1fr]">
                <dt className="font-semibold text-slate-800">{group.title}</dt>
                <dd>{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Professional experience</h2>
          {jobs.map((item) => (
            <div key={item.company} className="mt-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold">
                  {item.role} | {item.company}
                </h3>
                <p className="text-xs text-slate-500">{item.period}</p>
              </div>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-700">
                {item.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="mt-5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Internship experience</h2>
          <div className="mt-2 space-y-3">
            {internships.map((item) => (
              <div key={item.company}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold">
                    {item.role} | {item.company}
                  </h3>
                  <p className="text-xs text-slate-500">{item.period}</p>
                </div>
                <p className="text-sm leading-6 text-slate-700">{item.summary}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Client work at Kalpna Traders</h2>
          <ul className="mt-2 space-y-1 text-sm leading-6 text-slate-700">
            {clientWork.map((project) => {
              const live = project.links.find((link) => link.label === "Live site");
              return (
                <li key={project.title}>
                  <span className="font-semibold text-slate-800">{project.title}</span>
                  {" — "}
                  {project.summary}
                  {live ? (
                    <>
                      {" "}
                      <a href={live.href}>{live.href.replace(/^https:\/\//, "").replace(/\/$/, "")}</a>
                    </>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mt-5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Academic projects</h2>
          <div className="mt-2 space-y-3">
            {academic.map((project) => (
              <div key={project.title}>
                <h3 className="text-sm font-semibold">{project.title}</h3>
                <p className="text-sm leading-6 text-slate-700">{project.solution}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Additional technical exposure</h2>
          <dl className="mt-2 space-y-1 text-sm leading-6 text-slate-700">
            {exposure.map((group) => (
              <div key={group.title} className="grid gap-1 sm:grid-cols-[9.5rem_1fr]">
                <dt className="font-semibold text-slate-800">{group.title}</dt>
                <dd>{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-sm leading-6 text-slate-600">{learningNote}</p>
        </section>

        <section className="mt-5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Education</h2>
          {education.map((item) => (
            <div key={item.degree} className="mt-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold">{item.degree}</h3>
                <p className="text-xs text-slate-500">{item.period}</p>
              </div>
              <p className="text-sm text-slate-600">
                {`${item.institute}${item.location ? `, ${item.location}` : ""}${item.score ? ` · ${item.score}` : ""}`}
              </p>
            </div>
          ))}
        </section>

        <section className="mt-5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Certifications</h2>
          <ul className="mt-2 space-y-1 text-sm leading-6 text-slate-700">
            {credentials.map((item) => (
              <li key={item.title}>
                {item.title} — {item.org}
                {item.period ? ` | ${item.period}` : ""}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-5">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Links</h2>
          <p className="mt-2 text-sm leading-6 text-slate-700">
            Portfolio: {siteConfig.url.replace("https://", "")}
            {" | "}
            GitHub: github.com/Anurodh9550
            {" | "}
            <a href="https://oldcarbazar.com/">oldcarbazar.com</a>
          </p>
        </section>
      </article>
    </main>
  );
}
