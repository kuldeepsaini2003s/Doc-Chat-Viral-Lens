import { render, screen } from "@testing-library/react";
import { MessageBubble } from "@/features/chat/components/MessageBubble";
import type { ChatMessage } from "@/features/chat/schemas/chatSchemas";

function message(role: ChatMessage["role"]): ChatMessage {
  return { id: "1", role, content: "hi there", citations: [], createdAt: "now" };
}

describe("MessageBubble", () => {
  it("shows the content for a user message", () => {
    render(<MessageBubble message={message("user")} />);
    expect(screen.getByText("hi there")).toBeInTheDocument();
  });

  it("shows the content for an assistant message", () => {
    render(<MessageBubble message={message("assistant")} />);
    expect(screen.getByText("hi there")).toBeInTheDocument();
  });
});
