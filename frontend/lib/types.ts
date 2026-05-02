// ─── Core Types ───────────────────────────────────────────────────────────────

export type Lang = "hi" | "mr" | "en";

export interface Article {
  id: string;
  slug: string;
  // Multilingual titles
  titleHi: string;
  titleMr: string;
  titleEn: string;
  // Multilingual excerpts (1-line insight)
  excerptHi: string;
  excerptMr: string;
  excerptEn: string;
  // Multilingual full content
  contentHi: string;
  contentMr: string;
  contentEn: string;
  // Metadata
  category: string;
  categorySlug: string;
  imageUrl: string;
  imageAlt: string;
  author: string;
  publishedAt: string; // ISO string
  readingTime: number;
  featured: boolean;
  languages: Lang[]; // which languages this article has content for
}

export interface Video {
  id: string;
  titleHi: string;
  titleMr: string;
  titleEn: string;
  youtubeUrl: string;
  thumbnailUrl: string;
  featured: boolean;
  publishedAt: string;
}

export interface EkVicharrQuote {
  quoteHi: string;
  quoteMr: string;
  quoteEn: string;
  attribution: string;
  date: string;
}

export interface NavCategory {
  labelHi: string;
  labelMr: string;
  labelEn: string;
  slug: string;
}
