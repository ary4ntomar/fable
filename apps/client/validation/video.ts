export interface Avatar {
  avatarId: string;
  name: string;
  images: string[];
}

export interface AvatarResponse {
  message: string;
  avatars: Avatar[];
}

export interface VideoResponse {
  message: string;
  playbackUrl: string;
}
