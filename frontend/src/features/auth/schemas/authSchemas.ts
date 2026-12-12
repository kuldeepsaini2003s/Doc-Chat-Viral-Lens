import { z } from "zod";

export const credentialsSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const registerSchema = credentialsSchema.extend({
  name: z.string().trim().min(1, "Enter your name"),
});

export const signedInUserSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
});

export type Credentials = z.infer<typeof credentialsSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type SignedInUser = z.infer<typeof signedInUserSchema>;
