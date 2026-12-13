"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { navItems, siteConfig } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-[var(--paper)]/95 backdrop-blur",
        scrolled && "shadow-[0_1px_0_var(--line)]"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#home" className="shrink-0 whitespace-nowrap font-display text-lg text-[var(--ink)]">
          {siteConfig.name}
        </a>
        <nav className="hidden items-center gap-5 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-[var(--quiet)] transition hover:text-[var(--ink)]">
              {item.name}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Toggle color theme"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="flex h-9 w-9 items-center justify-center border border-[var(--line)] text-[var(--ink)]"
          >
            {mounted && theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
          <a href={siteConfig.resume} className="hidden border border-[var(--line)] px-3 py-2 text-sm text-[var(--ink)] hover:border-[var(--mark)] sm:inline-flex">
            Resume
          </a>
          <a href="#contact" className="hidden bg-[var(--mark)] px-3 py-2 text-sm font-medium text-[var(--mark-ink)] sm:inline-flex">
            Contact
          </a>
          <button type="button" className="flex h-9 w-9 items-center justify-center text-[var(--ink)] lg:hidden" aria-label="Menu" onClick={() => setOpen((v) => !v)}>
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-[var(--line)] bg-[var(--paper)] px-4 py-3 lg:hidden">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="block py-2 text-sm text-[var(--ink)]">
              {item.name}
            </a>
          ))}
          <a href={siteConfig.resume} onClick={() => setOpen(false)} className="block py-2 text-sm text-[var(--mark)]">
            Resume
          </a>
        </div>
      )}
    </header>
  );
}
