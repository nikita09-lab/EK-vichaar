import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getArticlesByCategory, navCategories, getFeaturedArticle } from "@/lib/data";
import HeroCard from "@/components/cards/HeroCard";
import ArticleGrid from "@/components/sections/ArticleGrid";
import EkVicharrSection from "@/components/sections/EkVicharrSection";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return navCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = navCategories.find((c) => c.slug === slug);
  if (!cat) return {};
  return {
    title: cat.label,
    description: `Latest ${cat.label} news from Ek Vicharr — Digital Journalism with Traditional Gravity.`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const cat = navCategories.find((c) => c.slug === slug);
  if (!cat) notFound();

  // For the "politics" category show the featured story; for others use first result
  const allInCat = getArticlesByCategory(slug);
  const featured =
    slug === "politics" ? getFeaturedArticle() : allInCat[0] ?? null;
  const grid = allInCat.filter((a) => !a.featured);

  return (
    <div className="max-w-[1280px] mx-auto px-4 md:px-12 py-10">
      {/* ── Breadcrumb + Filter bar ───────────────────────────────────────── */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-[#8e706d] pb-4">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 font-['Inter'] text-[12px] text-zinc-500"
        >
          <Link href="/" className="hover:text-[#a51c1c] transition-colors">
            Home
          </Link>
          <span className="text-zinc-300">/</span>
          <span className="font-bold text-zinc-900">{cat.label}</span>
        </nav>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <span className="font-['Inter'] text-[11px] font-semibold text-zinc-500 uppercase tracking-widest">
            Filter by:
          </span>
          <button className="bg-[#a51c1c] text-white font-['Inter'] text-[11px] font-black uppercase tracking-widest px-4 py-2 hover:opacity-90 transition-opacity">
            Marathi
          </button>
          <button className="bg-transparent text-zinc-900 border border-[#8e706d] font-['Inter'] text-[11px] font-black uppercase tracking-widest px-4 py-2 hover:bg-[#f7dcd9] transition-colors">
            Hindi
          </button>
        </div>
      </div>

      {/* ── Category heading ──────────────────────────────────────────────── */}
      <h1 className="font-['Noto_Sans_Devanagari',_sans-serif] text-[40px] md:text-[52px] font-black text-zinc-900 mb-8">
        {cat.label}
      </h1>

      {/* ── Featured story (if available) ─────────────────────────────────── */}
      {featured && <HeroCard article={featured} />}

      {/* ── Ek Vicharr of the Day ─────────────────────────────────────────── */}
      <EkVicharrSection />

      {/* ── Article grid ──────────────────────────────────────────────────── */}
      {grid.length > 0 ? (
        <ArticleGrid articles={grid} />
      ) : (
        <p className="font-['Noto_Sans_Devanagari',_sans-serif] text-[18px] text-zinc-500 py-12 text-center">
          More stories coming soon.
        </p>
      )}

      {/* ── Pagination ────────────────────────────────────────────────────── */}
      {grid.length > 0 && (
        <nav
          aria-label="Pagination"
          className="mt-12 flex justify-center items-center gap-2"
        >
          {/* Prev */}
          <button
            aria-label="Previous page"
            disabled
            className="w-10 h-10 border border-[#8e706d] flex items-center justify-center text-zinc-400 disabled:opacity-40"
          >
            ‹
          </button>
          {/* Pages */}
          {[1, 2, 3].map((p) => (
            <button
              key={p}
              className={`w-10 h-10 border font-['Inter'] text-sm font-bold transition-colors ${
                p === 1
                  ? "bg-[#a51c1c] text-white border-[#a51c1c]"
                  : "border-[#8e706d] text-zinc-900 hover:bg-[#f7dcd9]"
              }`}
            >
              {p}
            </button>
          ))}
          <span className="text-zinc-400 font-['Inter'] text-sm">…</span>
          {/* Next */}
          <button
            aria-label="Next page"
            className="w-10 h-10 border border-[#8e706d] flex items-center justify-center text-zinc-500 hover:bg-[#f7dcd9] transition-colors"
          >
            ›
          </button>
        </nav>
      )}
    </div>
  );
}
