"use client";

import { useEffect, useMemo, useState } from "react";
import { commandItems } from "@/lib/data";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
      if (event.key === "Escape") setOpen(false);
    };
    const openPalette = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command", openPalette);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command", openPalette);
    };
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return commandItems.filter((item) => item.name.toLowerCase().includes(q));
  }, [query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center bg-black/60 px-4 pt-[18vh] backdrop-blur-sm" onClick={() => setOpen(false)}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="panel w-full max-w-lg overflow-hidden shadow-lg"
        onClick={(event) => event.stopPropagation()}
      >
        <input
          autoFocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Jump to a section"
          className="w-full border-b border-[var(--line)] bg-transparent px-4 py-4 text-sm text-[var(--ink)] outline-none"
        />
        <ul className="max-h-72 overflow-auto p-2">
          {results.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block px-3 py-2 text-sm text-[var(--ink)] hover:bg-[var(--chip)]"
              >
                {item.name}
              </a>
            </li>
          ))}
          {results.length === 0 && <li className="px-3 py-6 text-sm text-[var(--faint)]">No matching section.</li>}
        </ul>
      </div>
    </div>
  );
}
