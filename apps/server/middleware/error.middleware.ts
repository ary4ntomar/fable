import type { Request, Response, NextFunction } from "express";

export function errorHandler(
  err: any,
  _req: Request,
  res: Response,
  next: NextFunction,
) {
  //safety-switch
  if (res.headersSent) {
    return next(err);
  }

  // smart status and msg
  const statusCode = typeof err?.statusCode === "number" ? err.statusCode : 500;
  const message =
    statusCode === 500
      ? "Internal Server Error"
      : err?.message || "Something went wrong";

  // prinit to your terminal
  console.error(err);

  // send the clean answer to the user

  res.status(statusCode).json({
    message: message,
  });
}
