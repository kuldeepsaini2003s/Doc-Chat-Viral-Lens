import { Request, Response, NextFunction } from "express";
import { logger } from "../logger.js";

interface HttpError {
  status?: number;
  message?: string;
}

const errorHandler = (
  err: HttpError,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  const status = err.status || 500;
  const message = status === 500 ? "Something went wrong" : err.message;

  if (status === 500) {
    logger.error("Unhandled error", err);
  }

  return res.status(status).json({ success: false, message });
};

export { errorHandler };
