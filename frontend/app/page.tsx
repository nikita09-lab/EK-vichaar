import type { Metadata } from "next";
import HeroCard from "@/components/cards/HeroCard";
import ArticleGrid from "@/components/sections/ArticleGrid";
import EkVicharrSection from "@/components/sections/EkVicharrSection";
import { getFeaturedArticle, getLatestArticles } from "@/lib/data";

export const metadata: Metadata = {
  title: "Ek Vicharr — Digital Journalism with Traditional Gravity",
  description:
    "India's bilingual news portal for Marathi and Hindi readers. Breaking news, politics, sports, entertainment, and more.",
};

export default function HomePage() {
  const featured = getFeaturedArticle();
  const latest = getLatestArticles(6);

  return (
    <div className="max-w-[1280px] mx-auto px-4 md:px-12 py-10">
      {/* ── Hero (Featured story) ─────────────────────────────────────────── */}
      <HeroCard article={featured} />

      {/* ── Ek Vicharr of the Day ─────────────────────────────────────────── */}
      <EkVicharrSection />

      {/* ── Latest Articles Grid ──────────────────────────────────────────── */}
      <ArticleGrid articles={latest} title="Latest Stories" />
    </div>
  );
}
