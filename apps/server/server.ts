import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import { authRouter } from "./routes/auth";
import { avatarRouter } from "./routes/avatar";
import { videoRouter } from "./routes/video";
import { errorHandler } from "./middleware/error.middleware";
import { fetchAvatarRouter as myAvatar } from "./routes/myAvatars";
import { fetchVideoRouter as myVideo } from "./routes/myVideo";
import { env } from "./config/env";

const app = express();

const PORT = env.PORT || 3001;
const allowedOrigin = env.CORS_ORIGIN || "http://localhost:3000";

app.use(
  cors({
    origin: allowedOrigin,
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

//signin/signup/logout routes
app.use("/api/v1", authRouter);

//avatar generation + auto save route
app.use("/api/v1", avatarRouter);

//video genrnation + auto save route
app.use("/api/v1/", videoRouter);

// view generated image hisotry
app.use("/api/v1/", myAvatar);

// view generated video history
app.use("/api/v1", myVideo);

//global error handler
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Running on port ${PORT}......`);
});
