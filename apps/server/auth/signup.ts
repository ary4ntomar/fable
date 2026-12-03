import { Router } from "express";
import { signupSchema } from "../validators/validator";
import { prisma } from "../database/db";
import bcrypt from "bcrypt";
import { createAuthSession } from "../services/auth.service";

export const signupRoute = Router();

signupRoute.post("/signup", async (req, res, next) => {
  try {
    const { data, success, error } = signupSchema.safeParse(req.body);
    if (!success)
      return res.status(400).json({
        message: "Invalid credentials",
        error: error.flatten().fieldErrors,
      });
    const { username, password } = data;

    const userExist = await prisma.user.findUnique({
      where: {
        username,
      },
    });

    if (userExist)
      return res.status(409).json({ message: "User already exists" });

    const hashpassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        username,
        password: hashpassword,
      },
    });

    await createAuthSession(newUser.id, res);

    return res.status(201).json({
      message: "Account Successfully created",
    });
  } catch (err) {
    next(err);
  }
});
