import { prisma } from "../../../platform/persistence/prisma.js";
import { answerQuestion } from "../domain/answer.js";
import { ingestDocument } from "../../documents/index.js";
import { createConversation, requireOwnedConversation } from "./conversation.service.js";
import { toJsonColumn } from "../../../shared/utils/jsonColumn.js";

async function resolveConversation(userId: string, conversationId: string | undefined, title: string) {
  if (conversationId) {
    return requireOwnedConversation(userId, conversationId);
  }
  const created = await createConversation(userId, title);
  return created.id;
}

const ask = async (userId: string, query: string, incomingId?: string) => {
  const conversationId = await resolveConversation(userId, incomingId, query);

  await prisma.chatMessage.create({
    data: { conversationId, role: "user", content: query },
  });

  const result = await answerQuestion(conversationId, query);

  await prisma.chatMessage.create({
    data: {
      conversationId,
      role: "assistant",
      content: result.answer,
      kind: result.kind,
      citations: toJsonColumn(result.citations),
    },
  });

  return { conversationId, ...result };
};

const attachDocument = async (
  userId: string,
  incomingId: string | undefined,
  fileName: string,
  fileBuffer: Buffer,
) => {
  const conversationId = await resolveConversation(userId, incomingId, fileName);
  const result = await ingestDocument(conversationId, userId, fileName, fileBuffer);
  return { conversationId, ...result };
};

export { ask, attachDocument };
