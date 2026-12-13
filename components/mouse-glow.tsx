"use client";

import { useEffect, useRef } from "react";

export default function MouseGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(pointer: coarse)").matches) return;
    const move = (event: PointerEvent) => {
      node.style.transform = `translate(${event.clientX - 180}px, ${event.clientY - 180}px)`;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-30 hidden h-[360px] w-[360px] rounded-full bg-[#3EC8FF]/15 blur-3xl md:block"
    />
  );
}
