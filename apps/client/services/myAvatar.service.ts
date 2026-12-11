import { api } from "@/lib/api";
import { Avatar } from "@/validation/myAvatar";

export async function getAvatars(): Promise<Avatar[]> {
  const res = await api.get("/api/v1/avatars");

  return res.data.avatars ?? [];
}
