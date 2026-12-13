"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <Reveal className="mb-8 max-w-2xl">
      {eyebrow && <p className="kicker mb-3">{eyebrow}</p>}
      <h2 className="font-display text-3xl font-normal tracking-tight text-[var(--ink)] sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-sm leading-6 text-[var(--quiet)]">{subtitle}</p>}
    </Reveal>
  );
}
