import { ZodSchema } from "zod";

const validate = <T>(schema: ZodSchema<T>, data: unknown): T => {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw { status: 400, message: result.error.issues[0]?.message || "Invalid input" };
  }
  return result.data;
};

export { validate };
