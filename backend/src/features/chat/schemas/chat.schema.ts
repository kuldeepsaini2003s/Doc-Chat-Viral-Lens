import { z } from "zod";

export const askSchema = z
  .object({
    query: z.string().min(1, "Ask a question").max(2000),
    conversationId: z.string().uuid().optional(),
  })
  .strict();

export const uploadSchema = z
  .object({
    conversationId: z.string().uuid().optional(),
  })
  .strict();
