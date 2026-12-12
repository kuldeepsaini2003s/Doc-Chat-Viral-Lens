import { credentialsSchema, registerSchema } from "@/features/auth/schemas/authSchemas";

describe("credentialsSchema", () => {
  it("accepts a valid email and password", () => {
    const result = credentialsSchema.safeParse({ email: "a@b.com", password: "longenough" });
    expect(result.success).toBe(true);
  });

  it("rejects an invalid email", () => {
    const result = credentialsSchema.safeParse({ email: "nope", password: "longenough" });
    expect(result.success).toBe(false);
  });

  it("rejects a short password", () => {
    const result = credentialsSchema.safeParse({ email: "a@b.com", password: "short" });
    expect(result.success).toBe(false);
  });
});

describe("registerSchema", () => {
  it("accepts a name with valid credentials", () => {
    const result = registerSchema.safeParse({ name: "Kuldeep", email: "a@b.com", password: "longenough" });
    expect(result.success).toBe(true);
  });

  it("rejects a blank name", () => {
    const result = registerSchema.safeParse({ name: "  ", email: "a@b.com", password: "longenough" });
    expect(result.success).toBe(false);
  });
});
