"use client";

import { useEffect, useState } from "react";

const heroVideo = "/Software_engineer_coding_on_laptop_20261007012905.mp4";
const lowerVideo = "/System_scans_cars_and_data_20261007013810.mp4";

export default function PageVideos() {
  const [showLower, setShowLower] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const projects = document.getElementById("projects");
      if (!projects) return;
      setShowLower(projects.getBoundingClientRect().top < window.innerHeight * 0.72);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <video
        className={`pointer-events-none fixed inset-0 -z-10 h-full w-full object-cover brightness-[0.55] transition-opacity duration-700 ${showLower ? "opacity-0" : "opacity-100"}`}
        src={heroVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label="Software engineer coding in a dark blue workspace"
      />
      <video
        className={`pointer-events-none fixed inset-0 -z-10 h-full w-full object-cover brightness-[0.32] transition-opacity duration-700 ${showLower ? "opacity-100" : "opacity-0"}`}
        src={lowerVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label="System scanning cars and data"
      />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-r from-[#050910]/95 via-[#050910]/75 to-[#050910]/25" />
    </>
  );
}
