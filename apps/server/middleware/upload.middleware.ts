import multer from "multer";
//Multer acts as middleware that receives the multipart request and extracts the file.

const FIVE_MB = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const avatarUpload = multer({
  storage: multer.memoryStorage(), // memoryStorage() tells multer to keep the uploaded file in memory

  limits: {
    fileSize: FIVE_MB, // this is 5MB because 1MB is 1024 x 1024 bytes
  },

  fileFilter: (_req, file, cb) => {
    //filefilter: Multer calls this when a file is received.
    if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      cb(null, true);
      return;
    }
    const err = new Error("Only JPEG, PNG, and WebP images are allowed");
    (err as Error & { statusCode?: number }).statusCode = 400;
    cb(err);
  },
});
