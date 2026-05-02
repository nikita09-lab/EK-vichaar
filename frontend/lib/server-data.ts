import fs from "fs";
import path from "path";
import type { Article, Video } from "./types";

const ARTICLES_PATH = path.join(process.cwd(), "data/articles.json");
const VIDEOS_PATH = path.join(process.cwd(), "data/videos.json");

function readJSON<T>(filePath: string, fallback: T): T {
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJSON<T>(filePath: string, data: T): void {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

// ── Articles ──────────────────────────────────────────────────────────────────
export function getAllArticles(): Article[] {
  return readJSON<Article[]>(ARTICLES_PATH, []);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return getAllArticles().find((a) => a.slug === slug);
}

export function getArticleById(id: string): Article | undefined {
  return getAllArticles().find((a) => a.id === id);
}

export function getFeaturedArticle(): Article | undefined {
  return getAllArticles().find((a) => a.featured);
}

export function getLatestArticles(count = 6): Article[] {
  return getAllArticles()
    .filter((a) => !a.featured)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, count);
}

export function getArticlesByCategory(slug: string): Article[] {
  return getAllArticles()
    .filter((a) => a.categorySlug === slug)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export function saveArticles(articles: Article[]): void {
  writeJSON(ARTICLES_PATH, articles);
}

// ── Videos ────────────────────────────────────────────────────────────────────
export function getAllVideos(): Video[] {
  return readJSON<Video[]>(VIDEOS_PATH, []);
}

export function saveVideos(videos: Video[]): void {
  writeJSON(VIDEOS_PATH, videos);
}
