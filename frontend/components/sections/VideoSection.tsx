"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import type { Video } from "@/lib/types";

function getYouTubeId(url: string) {
  const match = url.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/);
  return match?.[1] ?? null;
}

interface Props { videos: Video[] }

export default function VideoSection({ videos }: Props) {
  const { t } = useLanguage();
  if (!videos.length) return null;

  const featured = videos.find((v) => v.featured) || videos[0];
  const rest = videos.filter((v) => v.id !== featured.id).slice(0, 4);
  const featuredId = getYouTubeId(featured.youtubeUrl);

  return (
    <section className="my-14">
      <motion.div initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.4 }}
        className="flex items-center gap-4 mb-8">
        <h2 className="font-['Noto_Sans_Devanagari',_sans-serif] text-[28px] font-black text-zinc-900">
          {t("वीडियो", "व्हिडिओ", "Videos")}
        </h2>
        <div className="flex-1 h-0.5 bg-zinc-200"/>
        <a href="https://www.youtube.com/@ekvicharr" target="_blank" rel="noopener noreferrer"
          className="font-['Inter'] text-[11px] font-black uppercase tracking-widest text-[#a51c1c] border border-[#a51c1c] px-3 py-1 hover:bg-[#a51c1c] hover:text-white transition-colors">
          {t("सभी देखें →", "सर्व पाहा →", "View All →")}
        </a>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Featured video */}
        {featuredId && (
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="lg:col-span-2 border-2 border-zinc-900 overflow-hidden">
            <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube.com/embed/${featuredId}?rel=0&modestbranding=1`}
                title={t(featured.titleHi, featured.titleMr, featured.titleEn)}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen loading="lazy"/>
            </div>
            <div className="p-4 bg-white">
              <span className="font-['Inter'] text-[10px] font-black text-[#a51c1c] uppercase tracking-widest border border-[#a51c1c] px-2 py-0.5">
                {t("फीचर्ड", "वैशिष्ट्यीकृत", "Featured")}
              </span>
              <h3 className="font-['Noto_Sans_Devanagari',_sans-serif] text-[20px] font-bold text-zinc-900 mt-2 leading-snug">
                {t(featured.titleHi, featured.titleMr, featured.titleEn)}
              </h3>
            </div>
          </motion.div>
        )}

        {/* Grid */}
        <div className="flex flex-col gap-4">
          {rest.map((v, i) => {
            const vid = getYouTubeId(v.youtubeUrl);
            return (
              <motion.a key={v.id} href={v.youtubeUrl} target="_blank" rel="noopener noreferrer"
                initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group border border-zinc-900 flex items-center gap-3 bg-white hover:bg-[#fff0ee] transition-colors p-3">
                {vid && (
                  <div className="relative w-24 h-16 shrink-0 border border-zinc-200 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`https://img.youtube.com/vi/${vid}/mqdefault.jpg`} alt=""
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy"/>
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                      <span className="text-white text-xs">▶</span>
                    </div>
                  </div>
                )}
                <p className="font-['Noto_Sans_Devanagari',_sans-serif] text-[14px] font-bold text-zinc-900 leading-snug line-clamp-3">
                  {t(v.titleHi, v.titleMr, v.titleEn)}
                </p>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
