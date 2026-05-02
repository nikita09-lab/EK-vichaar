import { NextResponse } from "next/server";
import { getAllVideos, saveVideos } from "@/lib/server-data";
import type { Video } from "@/lib/types";

export async function GET() {
  return NextResponse.json(getAllVideos());
}

export async function POST(req: Request) {
  const body = await req.json();
  const videos = getAllVideos();
  const video: Video = {
    id: crypto.randomUUID(),
    titleHi: body.titleHi || "",
    titleMr: body.titleMr || "",
    titleEn: body.titleEn || "",
    youtubeUrl: body.youtubeUrl || "",
    thumbnailUrl: body.thumbnailUrl || "",
    featured: body.featured || false,
    publishedAt: new Date().toISOString(),
  };
  videos.unshift(video);
  saveVideos(videos);
  return NextResponse.json(video, { status: 201 });
}
