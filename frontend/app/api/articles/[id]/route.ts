import { NextResponse } from "next/server";
import { getAllArticles, saveArticles } from "@/lib/server-data";

interface Params { params: Promise<{ id: string }> }

export async function GET(_req: Request, { params }: Params) {
  const { id } = await params;
  const article = getAllArticles().find((a) => a.id === id || a.slug === id);
  if (!article) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(article);
}

export async function PUT(req: Request, { params }: Params) {
  const { id } = await params;
  const body = await req.json();
  const articles = getAllArticles();
  const idx = articles.findIndex((a) => a.id === id);
  if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });
  articles[idx] = { ...articles[idx], ...body };
  saveArticles(articles);
  return NextResponse.json(articles[idx]);
}

export async function DELETE(_req: Request, { params }: Params) {
  const { id } = await params;
  const articles = getAllArticles().filter((a) => a.id !== id);
  saveArticles(articles);
  return NextResponse.json({ success: true });
}
