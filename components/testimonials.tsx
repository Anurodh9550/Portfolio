"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { testimonials } from "@/lib/data";
import { SectionHeading } from "./reveal";

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((v) => (v + 1) % testimonials.length), 5000);
    return () => window.clearInterval(id);
  }, []);

  const item = testimonials[index];

  return (
    <section id="testimonials" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Testimonials" title="How the work is described." />
        <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0c1526] p-8 shadow-[0_16px_40px_rgba(2,8,20,0.4)] transition duration-300 hover:border-[#3EC8FF]/40 hover:shadow-[0_24px_50px_rgba(2,8,20,0.6)] sm:p-12">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={item.focus}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              <p className="max-w-3xl font-display text-2xl leading-snug text-white sm:text-3xl">“{item.quote}”</p>
              <footer className="mt-6 text-sm text-slate-400">
                {item.role}
                <span className="text-slate-600"> · </span>
                {item.focus}
              </footer>
            </motion.blockquote>
          </AnimatePresence>
          <div className="mt-8 flex gap-2">
            {testimonials.map((entry, i) => (
              <button
                key={entry.focus}
                type="button"
                aria-label={`Show testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition ${i === index ? "w-8 bg-[#3EC8FF]" : "w-4 bg-white/20"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
