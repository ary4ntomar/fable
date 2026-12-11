import { api } from "@/lib/api";
import { VideoItem } from "@/validation/myVideo";

export async function getVideos(): Promise<VideoItem[]> {
  const res = await api.get("/api/v1/videos");

  const data = res.data.videoUrl;
  if (!data) return [];
  return Array.isArray(data) ? data : [data];
}