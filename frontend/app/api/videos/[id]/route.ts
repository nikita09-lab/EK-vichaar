import { NextResponse } from "next/server";
import { getAllVideos, saveVideos } from "@/lib/server-data";

interface Params { params: Promise<{ id: string }> }

export async function DELETE(_req: Request, { params }: Params) {
  const { id } = await params;
  const videos = getAllVideos().filter((v) => v.id !== id);
  saveVideos(videos);
  return NextResponse.json({ success: true });
}
