"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import { heroStats, siteConfig } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { TechLogo } from "@/components/tech-logo";

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((v) => (v + 1) % siteConfig.titles.length), 2200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="home" className="relative z-10 flex min-h-[100svh] items-center bg-transparent px-4 pb-16 pt-28 sm:px-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-[#0c1526] px-3 py-1.5 text-xs font-medium text-cyan-100">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
            Available for freelance and full-time roles
          </p>

          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            {siteConfig.name}
          </h1>

          <div className="mt-3 h-9 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={siteConfig.titles[index]}
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -18, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="text-xl font-medium text-[#3EC8FF] sm:text-2xl"
              >
                {siteConfig.titles[index]}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <a href="#projects">
                View Projects <ArrowUpRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outline" className="border-white/20 bg-[#0c1526] hover:border-[#3EC8FF]">
              <a href="#contact">Hire Me</a>
            </Button>
            <Button asChild variant="outline" className="border-white/20 bg-[#0c1526] hover:border-[#3EC8FF]">
              <a href={siteConfig.resume} download>
                <Download className="h-4 w-4" /> Resume
              </a>
            </Button>
          </div>
          <div className="mt-8 flex max-w-2xl flex-wrap gap-2">
            {["Python", "Django", "Next.js", "PostgreSQL"].map((item) => (
              <span key={item} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0c1526] px-3 py-1.5 text-xs text-slate-100">
                <TechLogo name={item} size={14} />
                {item}
              </span>
            ))}
          </div>
        </div>

        <dl className="flex flex-col items-end gap-4 self-center lg:w-[22rem] lg:shrink-0">
          {heroStats.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center justify-center rounded-full border border-[#3EC8FF]/30 bg-[#0c1526] text-center shadow-[0_18px_40px_rgba(2,8,20,0.55)] transition duration-300 hover:border-[#3EC8FF]/70 hover:shadow-[0_24px_50px_rgba(62,200,255,0.28)] ${
                index === 0
                  ? "h-28 w-28 sm:h-32 sm:w-32 lg:mr-0 lg:-translate-y-2"
                  : index === 1
                    ? "h-32 w-32 sm:h-36 sm:w-36 lg:mr-2 lg:translate-y-2"
                    : "h-32 w-32 sm:h-36 sm:w-36 lg:mr-16 lg:translate-y-6"
              }`}
            >
              <dt className={`font-display font-semibold leading-none text-[#3EC8FF] ${index === 0 ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"}`}>{stat.value}</dt>
              <dd className={`mt-1.5 px-2 leading-tight text-slate-300 ${index === 0 ? "max-w-[5.6rem] text-[10px]" : "mt-2 max-w-[7.2rem] px-3 text-[11px]"}`}>{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
