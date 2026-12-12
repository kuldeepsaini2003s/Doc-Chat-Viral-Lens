import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useChat } from "@/features/chat/hooks/useChat";
import * as chatApi from "@/features/chat/queries/chatApi";

jest.mock("@/features/chat/queries/chatApi");

const askMock = chatApi.askQuestion as jest.Mock;

function wrapper({ children }: { children: ReactNode }) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}

function setup() {
  return renderHook(
    () => useChat({ conversationId: null, onConversationCreated: jest.fn() }),
    { wrapper },
  );
}

describe("useChat", () => {
  beforeEach(() => askMock.mockReset());

  it("keeps the question and appends the answer on success", async () => {
    askMock.mockResolvedValue({ conversationId: "c1", answer: "the answer", citations: [], kind: "grounded" });
    const { result } = setup();

    act(() => result.current.send("my question"));

    await waitFor(() => expect(result.current.messages).toHaveLength(2));
    expect(result.current.messages[0].content).toBe("my question");
    expect(result.current.messages[1].content).toBe("the answer");
  });

  it("rolls back the question when the answer fails", async () => {
    askMock.mockRejectedValue(new Error("server down"));
    const { result } = setup();

    act(() => result.current.send("my question"));

    await waitFor(() => expect(result.current.error).toBe("server down"));
    expect(result.current.messages).toHaveLength(0);
  });
});
