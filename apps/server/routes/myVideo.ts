import { Router } from "express";
import { prisma } from "../database/db";
import { getSignedFileUrl } from "../services/storage.service";
import { authMiddleware } from "../middleware/auth.middleware";
export const fetchVideoRouter = Router();
fetchVideoRouter.use(authMiddleware);

fetchVideoRouter.get("/videos", async (req, res, next) => {
  try {
    const userId = req.userId;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const fetchVideo = await prisma.avatarVideo.findMany({
      where: {
        userId,
      },
    });

    const formattedVideos = await Promise.all(
      fetchVideo.map(async (video) => ({
        ...video,
        videoUrl: await getSignedFileUrl(video.videoUrl),
      })),
    );

    return res.status(200).json({
      message: "Video fetched successfully",
      videoUrl: formattedVideos,
    });
  } catch (err) {
    next(err);
  }
});
