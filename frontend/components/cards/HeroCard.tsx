"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import type { Article } from "@/lib/types";

export default function HeroCard({ article }: { article: Article }) {
  const { t } = useLanguage();
  const title = t(article.titleHi, article.titleMr, article.titleEn);
  const excerpt = t(article.excerptHi, article.excerptMr, article.excerptEn);

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      className="border-2 border-zinc-900 flex flex-col lg:flex-row mb-12">
      <Link href={`/article/${article.slug}`}
        className="group lg:w-2/3 h-[300px] md:h-[420px] lg:h-auto relative bg-zinc-200 border-b-2 lg:border-b-0 lg:border-r-2 border-zinc-900 overflow-hidden block">
        {article.imageUrl && (
          <Image src={article.imageUrl} alt={article.imageAlt || title} fill priority
            sizes="(max-width:1024px) 100vw, 67vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"/>
        )}
        <span className="absolute top-4 left-4 bg-[#a51c1c] text-white font-['Inter'] text-[10px] font-black uppercase tracking-widest px-3 py-1.5">
          {t("मुख्य खबर", "मुख्य बातमी", "Top Story")}
        </span>
      </Link>
      <div className="lg:w-1/3 p-6 md:p-8 flex flex-col justify-center bg-white">
        <span className="font-['Inter'] text-[11px] font-semibold text-[#a51c1c] uppercase tracking-widest mb-3">
          {article.category}
        </span>
        <Link href={`/article/${article.slug}`}>
          <h2 className="font-['Noto_Sans_Devanagari',_sans-serif] text-[26px] md:text-[30px] font-bold leading-[1.25] text-zinc-900 mb-4 hover:text-[#a51c1c] transition-colors">
            {title}
          </h2>
        </Link>
        <p className="font-['Noto_Sans_Devanagari',_sans-serif] text-[16px] text-zinc-600 leading-relaxed mb-6">
          {excerpt}
        </p>
        <div className="font-['Inter'] text-[12px] text-zinc-400 mt-auto">
          {new Date(article.publishedAt).toLocaleDateString("hi-IN")} • {article.author}
        </div>
      </div>
    </motion.div>
  );
}
