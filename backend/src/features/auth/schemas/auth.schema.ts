import { z } from "zod";

export const credentialsSchema = z
  .object({
    email: z.string().email("Email is not valid"),
    password: z.string().min(8, "Password must be at least 8 characters"),
  })
  .strict();

export const registerSchema = credentialsSchema
  .extend({
    name: z.string().trim().min(1, "Name is required"),
  })
  .strict();
