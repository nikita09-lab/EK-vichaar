"use client";

import { motion } from "framer-motion";
import ArticleCard from "@/components/cards/ArticleCard";
import type { Article } from "@/lib/data";

interface ArticleGridProps {
  articles: Article[];
  title?: string;
}

export default function ArticleGrid({ articles, title }: ArticleGridProps) {
  return (
    <section>
      {title && (
        <motion.h2
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="font-['Noto_Sans_Devanagari',_sans-serif] text-[36px] md:text-[48px] font-black text-zinc-900 leading-tight mb-8"
        >
          {title}
        </motion.h2>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article, i) => (
          <ArticleCard key={article.id} article={article} index={i} />
        ))}
      </div>
    </section>
  );
}
