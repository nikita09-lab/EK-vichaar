import { NextResponse } from "next/server";
import { getAllArticles, saveArticles } from "@/lib/server-data";
import type { Article } from "@/lib/types";

export async function GET() {
  const articles = getAllArticles();
  return NextResponse.json(articles);
}

export async function POST(req: Request) {
  const body = await req.json();
  const articles = getAllArticles();
  const newArticle: Article = {
    id: crypto.randomUUID(),
    slug: body.slug || body.titleEn?.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") || crypto.randomUUID(),
    titleHi: body.titleHi || "",
    titleMr: body.titleMr || "",
    titleEn: body.titleEn || "",
    excerptHi: body.excerptHi || "",
    excerptMr: body.excerptMr || "",
    excerptEn: body.excerptEn || "",
    contentHi: body.contentHi || "",
    contentMr: body.contentMr || "",
    contentEn: body.contentEn || "",
    category: body.category || "",
    categorySlug: body.categorySlug || "",
    imageUrl: body.imageUrl || "",
    imageAlt: body.imageAlt || "",
    author: body.author || "",
    publishedAt: body.publishedAt || new Date().toISOString(),
    readingTime: body.readingTime || 3,
    featured: body.featured || false,
    languages: body.languages || ["hi"],
  };
  articles.unshift(newArticle);
  saveArticles(articles);
  return NextResponse.json(newArticle, { status: 201 });
}
