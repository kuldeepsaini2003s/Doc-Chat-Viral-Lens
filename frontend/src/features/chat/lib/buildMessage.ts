import type { AnswerKind, ChatMessage, Citation } from "@/features/chat/schemas/chatSchemas";

export function buildMessage(
  role: ChatMessage["role"],
  content: string,
  citations: Citation[] = [],
  kind?: AnswerKind,
): ChatMessage {
  return {
    id: crypto.randomUUID(),
    role,
    content,
    citations,
    kind,
    createdAt: new Date().toISOString(),
  };
}
