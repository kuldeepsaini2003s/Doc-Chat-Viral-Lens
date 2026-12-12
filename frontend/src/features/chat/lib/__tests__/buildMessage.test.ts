import { buildMessage } from "@/features/chat/lib/buildMessage";

describe("buildMessage", () => {
  it("builds a user message with an id and timestamp", () => {
    const message = buildMessage("user", "hello");
    expect(message.role).toBe("user");
    expect(message.content).toBe("hello");
    expect(message.citations).toEqual([]);
    expect(message.id).toBeTruthy();
    expect(message.createdAt).toBeTruthy();
  });

  it("gives each message a unique id", () => {
    const first = buildMessage("user", "a");
    const second = buildMessage("user", "a");
    expect(first.id).not.toBe(second.id);
  });

  it("keeps citations on an assistant message", () => {
    const citations = [{ documentName: "a.pdf", version: 1, page: 2 }];
    const message = buildMessage("assistant", "answer", citations);
    expect(message.citations).toEqual(citations);
  });
});
