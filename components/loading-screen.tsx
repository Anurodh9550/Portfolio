"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setShow(false), 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#050910]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="text-center">
            <motion.div
              className="mx-auto mb-4 h-12 w-12 rounded-full border-2 border-[#3EC8FF] border-t-transparent"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
            />
            <p className="font-display text-lg font-semibold tracking-wide text-[#F8FAFC]">
              ANURODH KUMAR
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-cyan-200">
              Python Full Stack Developer
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
