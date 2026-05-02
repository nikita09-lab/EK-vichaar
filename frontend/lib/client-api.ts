import type { Article, Video } from "./types";

const BASE = "";

// ── Articles ──────────────────────────────────────────────────────────────────
export async function fetchArticles(): Promise<Article[]> {
  const res = await fetch(`${BASE}/api/articles`, { cache: "no-store" });
  if (!res.ok) return [];
  return res.json();
}

export async function fetchArticle(id: string): Promise<Article | null> {
  const res = await fetch(`${BASE}/api/articles/${id}`, { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

export async function createArticle(data: Partial<Article>): Promise<Article> {
  const res = await fetch(`${BASE}/api/articles`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateArticle(id: string, data: Partial<Article>): Promise<Article> {
  const res = await fetch(`${BASE}/api/articles/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteArticle(id: string): Promise<void> {
  await fetch(`${BASE}/api/articles/${id}`, { method: "DELETE" });
}

// ── Videos ────────────────────────────────────────────────────────────────────
export async function fetchVideos(): Promise<Video[]> {
  const res = await fetch(`${BASE}/api/videos`, { cache: "no-store" });
  if (!res.ok) return [];
  return res.json();
}

export async function createVideo(data: Partial<Video>): Promise<Video> {
  const res = await fetch(`${BASE}/api/videos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteVideo(id: string): Promise<void> {
  await fetch(`${BASE}/api/videos/${id}`, { method: "DELETE" });
}

// ── Upload ────────────────────────────────────────────────────────────────────
export async function uploadImage(file: File): Promise<string> {
  const form = new FormData();
  form.append("file", file);
  const res = await fetch(`${BASE}/api/upload`, { method: "POST", body: form });
  const data = await res.json();
  return data.url as string;
}
