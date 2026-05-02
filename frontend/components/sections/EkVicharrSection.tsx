"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { ekVicharrOfTheDay } from "@/lib/constants";

export default function EkVicharrSection() {
  const { lang } = useLanguage();
  const quote = lang === "mr" ? ekVicharrOfTheDay.quoteMr : lang === "en" ? ekVicharrOfTheDay.quoteEn : ekVicharrOfTheDay.quoteHi;
  const secondary = lang === "mr" ? ekVicharrOfTheDay.quoteHi : lang === "en" ? ekVicharrOfTheDay.quoteHi : ekVicharrOfTheDay.quoteEn;

  return (
    <motion.section initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
      aria-label="Ek Vicharr of the Day"
      className="my-14 border-2 border-zinc-900 bg-[#fff8f7] relative overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#a51c1c]"/>
      <div className="px-8 md:px-14 py-10 md:py-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="font-['Inter'] text-[11px] font-black uppercase tracking-widest text-[#a51c1c]">
            Ek Vicharr of the Day
          </span>
          <span className="font-['Inter'] text-[11px] text-zinc-400 uppercase tracking-widest">/ एक विचार</span>
          <span className="ml-auto font-['Inter'] text-[11px] text-zinc-400">{ekVicharrOfTheDay.date}</span>
        </div>
        <blockquote>
          <p className="font-['Noto_Sans_Devanagari',_sans-serif] text-[24px] md:text-[30px] font-bold leading-[1.45] text-zinc-900 mb-3">
            &ldquo;{quote}&rdquo;
          </p>
          <p className="font-['Noto_Sans_Devanagari',_sans-serif] text-[16px] text-zinc-500 italic leading-relaxed mb-5">
            &ldquo;{secondary}&rdquo;
          </p>
          <footer className="font-['Inter'] text-[13px] font-semibold text-[#a51c1c] uppercase tracking-wide">
            {ekVicharrOfTheDay.attribution}
          </footer>
        </blockquote>
      </div>
    </motion.section>
  );
}
