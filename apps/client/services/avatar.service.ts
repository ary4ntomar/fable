// Avatar generation API

import { AvatarResponse } from "@/validation/avatar";
import { api } from "@/lib/api";

export const createAvatar = async (formData: FormData) => {
  const response = await api.post<AvatarResponse>("/api/v1/avatar", formData);

  return response.data;
};
