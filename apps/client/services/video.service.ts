import { api } from "@/lib/api";
import { Avatar, AvatarResponse, VideoResponse } from "@/validation/video";

// Fetch avatars
export async function fetchAvatars(): Promise<Avatar[]> {
  const response = await api.get<AvatarResponse>("/api/v1/avatars");

  return response.data.avatars;
}

// Generate video
export async function generateVideo(data: {
  avatarId: string;
  prompt: string;
}): Promise<string> {
  const response = await api.post<VideoResponse>("/api/v1/video", data);

  return response.data.playbackUrl;
}
