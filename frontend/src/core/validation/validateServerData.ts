import { z } from "zod";
import { AppError } from "@/core/error-handling";

export function validateServerData<Schema extends z.ZodType>(
  schema: Schema,
  data: unknown,
): z.infer<Schema> {
  const parsed = schema.safeParse(data);
  if (parsed.success) return parsed.data;
  throw new AppError("validation", "The server sent data in an unexpected shape.");
}
