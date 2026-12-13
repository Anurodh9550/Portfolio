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
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#0A1220] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <input
          autoFocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Jump to a section"
          className="w-full border-b border-white/10 bg-transparent px-4 py-4 text-sm text-white outline-none"
        />
        <ul className="max-h-72 overflow-auto p-2">
          {results.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-2 text-sm text-slate-200 hover:bg-white/5"
              >
                {item.name}
              </a>
            </li>
          ))}
          {results.length === 0 && <li className="px-3 py-6 text-sm text-slate-500">No matching section.</li>}
        </ul>
      </div>
    </div>
  );
}
