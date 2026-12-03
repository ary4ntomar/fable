import { uploadFile, getSignedFileUrl } from "../services/storage.service";
import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { videoSchema } from "../validators/validator";
import { prisma } from "../database/db";
import { generateVideo } from "../services/video.service";
import { uuid } from "uuidv4";
export const videoRouter = Router();
videoRouter.use(authMiddleware);

videoRouter.post("/video", async (req, res, next) => {
  try {
    const { data, success, error } = videoSchema.safeParse(req.body);
    if (!success)
      return res.status(400).json({
        message: "Invalid request",
        error: error.flatten().fieldErrors,
      });

    if (!req.userId) return res.status(401).json({ message: "Unauthorized" });

    const avatar = await prisma.avatar.findFirst({
      where: {
        id: data.avatarId,
        userId: req.userId,
      },
      include: {
        avatarImage: true,
      },
    });

    if (!avatar) {
      return res.status(404).json({ message: "Avatar not found" });
    }

    const imageUrls = avatar.avatarImage
      .filter((image) => image.type === "model")
      .map((image) => image.url);

    if (imageUrls.length !== 3) {
      return res.status(400).json({
        message: "Avatar must have exactly 3 model reference images",
      });
    }
    const signedImageUrls = await Promise.all(
      imageUrls.map((imageUrl) => getSignedFileUrl(imageUrl)),
    );

    const result = await generateVideo(data.prompt, signedImageUrls);

    const videoId = uuid();
    const videoKey = `videos/${req.userId}/${videoId}.mp4`;

    await uploadFile(result.videoBuffer, videoKey, result.contentType);

    const video = await prisma.avatarVideo.create({
      data: {
        userId: req.userId,
        prompt: data.prompt,
        videoUrl: videoKey,
        duration: 5,
        width: 1280,
        height: 720,
        status: "Done",
        avatarVideoRef: {
          create: {
            avatarId: avatar.id,
          },
        },
      },
    });

    const playbackUrl = await getSignedFileUrl(video.videoUrl);

    return res.status(201).json({
      message: "Video generated successfully",
      video,
      playbackUrl,
    });
  } catch (err) {
    next(err);
  }
});
