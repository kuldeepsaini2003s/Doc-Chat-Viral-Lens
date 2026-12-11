import { Request, Response, NextFunction } from "express";
import { logger } from "../../platform/logger.js";

type Handler = (req: Request, res: Response, next: NextFunction) => Promise<unknown>;

const asyncHandler = (func: Handler) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(func(req, res, next)).catch((err) => {
      logger.error("Error in asyncHandler", err);
      next(err);
    });
  };
};

export { asyncHandler };
