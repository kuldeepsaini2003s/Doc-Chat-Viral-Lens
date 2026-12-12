import { answerSchema, conversationSchema } from "@/features/chat/schemas/chatSchemas";

describe("chat schemas", () => {
  it("parses a valid answer", () => {
    const result = answerSchema.safeParse({
      conversationId: "c1",
      answer: "yes",
      citations: [],
      kind: "grounded",
    });
    expect(result.success).toBe(true);
  });

  it("rejects a conversation missing its messages", () => {
    const result = conversationSchema.safeParse({ id: "c1", title: "t", documents: [] });
    expect(result.success).toBe(false);
  });
});
