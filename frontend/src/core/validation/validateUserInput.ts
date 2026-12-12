import { z } from "zod";

export function validateUserInput<Schema extends z.ZodType>(
  schema: Schema,
  data: unknown,
): z.infer<Schema> {
  return schema.parse(data);
}
