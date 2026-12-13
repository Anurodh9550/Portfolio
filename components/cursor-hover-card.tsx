"use client";

import { useCallback, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function CursorHoverCard({
  title,
  description,
  details,
  children,
  className,
}: {
  title: string;
  description: string;
  details?: { label: string; text: string }[];
  children: ReactNode;
  className?: string;
}) {
  const popupRef = useRef<HTMLDivElement | null>(null);
  const point = useRef({ x: 0, y: 0 });
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useLayoutEffect(() => {
    setMounted(true);
  }, []);

  const place = () => {
    const node = popupRef.current;
    if (!node) return;
    const width = node.offsetWidth || 300;
    const height = node.offsetHeight || 160;
    const pad = 12;
    let x = point.current.x + 18;
    let y = point.current.y + 20;
    if (x + width > window.innerWidth - pad) x = point.current.x - width - 16;
    if (y + height > window.innerHeight - pad) y = point.current.y - height - 16;
    node.style.left = `${Math.max(pad, x)}px`;
    node.style.top = `${Math.max(pad, y)}px`;
  };

  const placeRef = useRef(place);
  placeRef.current = place;

  const setPopup = useCallback((node: HTMLDivElement | null) => {
    popupRef.current = node;
    if (node) placeRef.current();
  }, []);

  useLayoutEffect(() => {
    if (open) placeRef.current();
  }, [open]);

  const track = (event: React.MouseEvent) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    point.current = { x: event.clientX, y: event.clientY };
    if (!open) setOpen(true);
    else place();
  };

  return (
    <motion.div
      onMouseEnter={track}
      onMouseMove={track}
      onMouseLeave={() => setOpen(false)}
      className={cn(
        "h-full shadow-[0_10px_28px_rgba(2,8,20,0.28)] transition-[border-color,box-shadow] duration-300 hover:border-[#3EC8FF]/50 hover:shadow-[0_24px_50px_rgba(2,8,20,0.62)]",
        className
      )}
    >
      {children}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                ref={setPopup}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.16 }}
                className="pointer-events-none fixed left-0 top-0 z-[80] w-[min(20rem,calc(100vw-1.5rem))] rounded-2xl border border-[#3EC8FF]/40 bg-[#0c1526] p-4 shadow-[0_24px_60px_rgba(2,8,20,0.72)]"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3EC8FF]">{title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-200">{description}</p>
                {details?.map((item) => (
                  <p key={item.label} className="mt-2 text-sm leading-6 text-slate-300">
                    <span className="font-medium text-white">{item.label}. </span>
                    {item.text}
                  </p>
                ))}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </motion.div>
  );
}
