"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { breakingHeadlines } from "@/lib/constants";

export default function BreakingTicker() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { lang } = useLanguage();
  const headlines = breakingHeadlines[lang === "en" ? "en" : lang === "mr" ? "mr" : "hi"];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    // Reset and clone for seamless loop
    track.innerHTML = headlines.map(h => `<span class="shrink-0 px-6 border-r border-white/20 py-px font-sans text-xs">${h}</span>`).join("");
    track.innerHTML += track.innerHTML;
  }, [headlines]);

  return (
    <div className="bg-[#a51c1c] text-white flex items-center overflow-hidden h-9 z-50 relative">
      <div className="shrink-0 flex items-center gap-1.5 px-4 bg-[#81000a] h-full font-['Inter'] text-[11px] font-black uppercase tracking-widest whitespace-nowrap border-r border-white/20">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-white animate-pulse"/>
        {lang === "mr" ? "ताज्या बातम्या" : lang === "en" ? "Breaking" : "ब्रेकिंग"}
      </div>
      <div className="flex-1 overflow-hidden">
        <div ref={trackRef} className="flex gap-0 animate-ticker whitespace-nowrap will-change-transform"/>
      </div>
    </div>
  );
}
