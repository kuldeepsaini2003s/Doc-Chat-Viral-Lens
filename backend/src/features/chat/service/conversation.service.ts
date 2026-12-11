import { prisma } from "../../../platform/persistence/prisma.js";
import { deleteByConversation } from "../../documents/index.js";
import { fromJsonColumn } from "../../../shared/utils/jsonColumn.js";
import type { Citation } from "../../../shared/types/index.js";

const NOT_FOUND = { status: 404, message: "Conversation not found" };

function titleFrom(firstMessage: string) {
  const cleaned = firstMessage.trim().replace(/\s+/g, " ");
  if (!cleaned) return "New chat";
  return cleaned.length > 60 ? `${cleaned.slice(0, 60)}...` : cleaned;
}

const createConversation = (userId: string, firstMessage: string) => {
  return prisma.conversation.create({
    data: { userId, title: titleFrom(firstMessage) },
  });
};

const listConversations = (userId: string) => {
  return prisma.conversation.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    select: { id: true, title: true, createdAt: true },
  });
};

const getConversation = async (userId: string, conversationId: string) => {
  const conversation = await prisma.conversation.findFirst({
    where: { id: conversationId, userId },
    include: {
      messages: { orderBy: { createdAt: "asc" } },
      documents: {
        orderBy: { createdAt: "asc" },
        include: { versions: { orderBy: { version: "desc" }, take: 1 } },
      },
    },
  });

  if (!conversation) throw NOT_FOUND;

  return {
    id: conversation.id,
    title: conversation.title,
    messages: conversation.messages.map((message) => ({
      id: message.id,
      role: message.role,
      content: message.content,
      kind: message.kind ?? undefined,
      citations: fromJsonColumn<Citation[]>(message.citations, []),
      createdAt: message.createdAt,
    })),
    documents: conversation.documents.map((document) => ({
      id: document.id,
      name: document.name,
      latestVersion: document.versions[0]?.version ?? 0,
      status: document.versions[0]?.status ?? "processing",
    })),
  };
};

const requireOwnedConversation = async (userId: string, conversationId: string) => {
  const found = await prisma.conversation.findFirst({
    where: { id: conversationId, userId },
    select: { id: true },
  });
  if (!found) throw NOT_FOUND;
  return found.id;
};

const deleteConversation = async (userId: string, conversationId: string) => {
  await requireOwnedConversation(userId, conversationId);
  await deleteByConversation(conversationId);
  await prisma.conversation.delete({ where: { id: conversationId } });
};

export {
  createConversation,
  listConversations,
  getConversation,
  requireOwnedConversation,
  deleteConversation,
};
