import jwt from "jsonwebtoken";
import { randomBytes, createHash } from "node:crypto";
import type { Response } from "express";
import { prisma } from "../database/db";
import { authCookies } from "./cookies.service";
import { env } from "../config/env";

export async function createAuthSession(userId: string, res: Response) {
  const JWT_SECRET = env.JWT_SECRET;

  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured");
  }

  const accessToken = jwt.sign({ sub: userId }, JWT_SECRET, {
    expiresIn: "15m",
  });

  const refreshToken = randomBytes(64).toString("hex");

  const tokenHash = createHash("sha256").update(refreshToken).digest("hex");

  const expireAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  await prisma.refreshToken.create({
    data: {
      userId,
      tokenHash,
      expireAt,
    },
  });

  authCookies(res, accessToken, refreshToken);
}
