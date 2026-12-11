import { Request } from "express";

export function currentUserId(req: Request): string {
  return req.user!.id;
}
