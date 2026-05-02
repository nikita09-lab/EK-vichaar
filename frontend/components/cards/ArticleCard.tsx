"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import type { Article } from "@/lib/types";

interface Props { article: Article; index?: number }

const variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.45, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] as const },
  }),
};

export default function ArticleCard({ article, index = 0 }: Props) {
  const { t } = useLanguage();
  const title = t(article.titleHi, article.titleMr, article.titleEn);
  const excerpt = t(article.excerptHi, article.excerptMr, article.excerptEn);
  const hasImage = !!article.imageUrl;

  return (
    <motion.article custom={index} variants={variants} initial="hidden"
      whileInView="visible" viewport={{ once: true, margin: "-60px" }}
      className="group border border-zinc-900 flex flex-col bg-white cursor-pointer hover:-translate-y-1 hover:shadow-[4px_4px_0_0_#1a1a1a] transition-all duration-200">
      <Link href={`/article/${article.slug}`} className="flex flex-col flex-1">
        {hasImage && (
          <div className="h-48 overflow-hidden border-b border-zinc-300 relative">
            <Image src={article.imageUrl} alt={article.imageAlt || title} fill
              sizes="(max-width:768px) 100vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"/>
          </div>
        )}
        <div className={`p-4 flex flex-col flex-1 ${!hasImage ? "bg-[#fff0ee]" : ""}`}>
          <span className="font-['Inter'] text-[11px] font-semibold text-[#a51c1c] uppercase tracking-widest mb-2 border border-[#a51c1c] w-max px-2 py-0.5">
            {article.category}
          </span>
          <h3 className="font-['Noto_Sans_Devanagari',_sans-serif] text-[21px] font-bold leading-[1.35] text-zinc-900 mb-2 line-clamp-3">
            {title}
          </h3>
          {/* 1-line insight */}
          <p className="font-['Noto_Sans_Devanagari',_sans-serif] text-[14px] text-zinc-500 leading-snug line-clamp-2 mb-3">
            {excerpt}
          </p>
          <div className="font-['Inter'] text-[12px] text-zinc-400 mt-auto pt-3 border-t border-zinc-200">
            {new Date(article.publishedAt).toLocaleDateString("hi-IN")} • {article.author}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
