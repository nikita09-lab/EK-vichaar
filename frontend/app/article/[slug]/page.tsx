import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getArticleBySlug, articles } from "@/lib/data";
import ArticleCard from "@/components/cards/ArticleCard";

interface Props {
  params: Promise<{ slug: string }>;
}

// Generate all static paths at build time
export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: article.imageUrl ? [article.imageUrl] : [],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  // Related: same category, excluding self
  const related = articles
    .filter((a) => a.categorySlug === article.categorySlug && a.id !== article.id)
    .slice(0, 3);

  return (
    <div className="max-w-[1280px] mx-auto px-4 md:px-12 py-10">
      {/* ── Breadcrumb ────────────────────────────────────────────────────── */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 font-['Inter'] text-[12px] text-zinc-500 mb-8 border-b border-zinc-200 pb-4"
      >
        <Link href="/" className="hover:text-[#a51c1c] transition-colors">
          Home
        </Link>
        <span className="text-zinc-300">/</span>
        <Link
          href={`/category/${article.categorySlug}`}
          className="hover:text-[#a51c1c] transition-colors"
        >
          {article.category}
        </Link>
        <span className="text-zinc-300">/</span>
        <span className="text-zinc-900 font-semibold truncate max-w-[240px]">
          {article.title}
        </span>
      </nav>

      {/* ── Article + Sidebar layout ──────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Main Article */}
        <article className="flex-1 min-w-0">
          {/* Category */}
          <span className="font-['Inter'] text-[11px] font-black text-[#a51c1c] uppercase tracking-widest mb-4 border border-[#a51c1c] px-2 py-1 inline-block">
            {article.category}
          </span>

          {/* Headline */}
          <h1 className="font-['Noto_Sans_Devanagari',_sans-serif] text-[32px] md:text-[42px] font-black leading-[1.2] text-zinc-900 mt-3 mb-4">
            {article.title}
          </h1>

          {/* Hindi headline */}
          {article.titleHindi && (
            <p className="font-['Noto_Sans_Devanagari',_sans-serif] text-[22px] text-zinc-500 mb-5 leading-snug">
              {article.titleHindi}
            </p>
          )}

          {/* Metadata row */}
          <div className="flex items-center gap-4 font-['Inter'] text-[12px] text-zinc-500 mb-6 pb-4 border-b-2 border-zinc-900">
            <span>By {article.author}</span>
            <span className="w-px h-4 bg-zinc-300" />
            <span>{article.publishedAt}</span>
            <span className="w-px h-4 bg-zinc-300" />
            <span>{article.readingTime} min read</span>
          </div>

          {/* Hero image */}
          {article.imageUrl && (
            <div className="relative w-full h-[300px] md:h-[460px] mb-8 border-2 border-zinc-900 overflow-hidden">
              <Image
                src={article.imageUrl}
                alt={article.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 65vw"
                className="object-cover"
              />
            </div>
          )}

          {/* Lead / excerpt */}
          <p className="font-['Noto_Sans_Devanagari',_sans-serif] text-[18px] font-semibold text-zinc-700 leading-[1.7] mb-6 border-l-4 border-[#a51c1c] pl-4">
            {article.excerpt}
          </p>

          {/* Body content */}
          {article.content && (
            <div className="prose-custom space-y-5">
              {article.content.split("\n\n").map((para, i) => (
                <p
                  key={i}
                  className="font-['Noto_Sans_Devanagari',_sans-serif] text-[17px] text-zinc-800 leading-[1.8]"
                >
                  {para}
                </p>
              ))}
            </div>
          )}
        </article>

        {/* ── Sidebar ───────────────────────────────────────────────────────── */}
        <aside className="lg:w-[300px] shrink-0">
          {/* Ek Vicharr mini widget */}
          <div className="border-2 border-zinc-900 bg-[#fff0ee] p-5 mb-8">
            <div className="font-['Inter'] text-[10px] font-black uppercase tracking-widest text-[#a51c1c] mb-3">
              Ek Vicharr / एक विचार
            </div>
            <p className="font-['Noto_Sans_Devanagari',_sans-serif] text-[18px] font-bold text-zinc-900 leading-snug">
              &ldquo;लोकतंत्र केवल मत देने का अधिकार नहीं है; यह गरिमा के साथ जीने का अधिकार है।&rdquo;
            </p>
            <p className="font-['Inter'] text-[12px] text-[#a51c1c] font-semibold mt-3 uppercase tracking-wide">
              — Dr. B.R. Ambedkar
            </p>
          </div>

          {/* Related articles */}
          {related.length > 0 && (
            <div>
              <h2 className="font-['Inter'] text-[11px] font-black uppercase tracking-widest text-zinc-500 mb-4 pb-2 border-b-2 border-zinc-900">
                Related Stories
              </h2>
              <div className="flex flex-col gap-4">
                {related.map((rel, i) => (
                  <Link
                    key={rel.id}
                    href={`/article/${rel.slug}`}
                    className="group flex gap-3 items-start border border-zinc-200 p-3 hover:border-zinc-900 transition-colors bg-white"
                  >
                    {rel.imageUrl && (
                      <div className="relative w-16 h-14 shrink-0 overflow-hidden border border-zinc-200">
                        <Image
                          src={rel.imageUrl}
                          alt={rel.imageAlt}
                          fill
                          sizes="64px"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div>
                      <span className="font-['Inter'] text-[10px] font-semibold text-[#a51c1c] uppercase tracking-widest block mb-1">
                        {rel.category}
                      </span>
                      <p className="font-['Noto_Sans_Devanagari',_sans-serif] text-[14px] font-bold text-zinc-900 leading-snug line-clamp-3">
                        {rel.title}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* ── More from this category ───────────────────────────────────────── */}
      {related.length > 0 && (
        <section className="mt-16 pt-8 border-t-2 border-zinc-900">
          <h2 className="font-['Noto_Sans_Devanagari',_sans-serif] text-[28px] font-black text-zinc-900 mb-8">
            More in {article.category}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((rel, i) => (
              <ArticleCard key={rel.id} article={rel} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
