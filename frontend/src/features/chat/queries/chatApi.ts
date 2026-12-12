import { z } from "zod";
import { httpClient, unwrapData } from "@/core/http";
import {
  answerSchema,
  conversationSchema,
  conversationSummarySchema,
  uploadResultSchema,
} from "@/features/chat/schemas/chatSchemas";
import type {
  AnswerResult,
  Conversation,
  ConversationSummary,
  UploadResult,
} from "@/features/chat/schemas/chatSchemas";

const ENDPOINTS = {
  conversations: "/api/conversations",
  conversation: (id: string) => `/api/conversations/${id}`,
  upload: "/api/conversations/upload",
  ask: "/api/chat/ask",
  document: (id: string) => `/api/documents/${id}`,
};

const conversationListSchema = z.object({
  conversations: z.array(conversationSummarySchema),
});

const conversationWrapSchema = z.object({ conversation: conversationSchema });

export async function fetchConversations(): Promise<ConversationSummary[]> {
  const response = await httpClient.get(ENDPOINTS.conversations);
  return unwrapData(conversationListSchema, response.data).conversations;
}

export async function fetchConversation(id: string): Promise<Conversation> {
  const response = await httpClient.get(ENDPOINTS.conversation(id));
  return unwrapData(conversationWrapSchema, response.data).conversation;
}

export async function deleteConversation(id: string): Promise<void> {
  await httpClient.delete(ENDPOINTS.conversation(id));
}

export async function askQuestion(
  query: string,
  conversationId?: string,
): Promise<AnswerResult> {
  const body = conversationId ? { query, conversationId } : { query };
  const response = await httpClient.post(ENDPOINTS.ask, body);
  return unwrapData(answerSchema, response.data);
}

export async function uploadDocument(
  file: File,
  conversationId: string | undefined,
  onProgress?: (percent: number) => void,
): Promise<UploadResult> {
  const form = new FormData();
  form.append("file", file);
  if (conversationId) form.append("conversationId", conversationId);
  const response = await httpClient.post(ENDPOINTS.upload, form, {
    onUploadProgress: (event) => {
      if (onProgress && event.total) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    },
  });
  return unwrapData(uploadResultSchema, response.data);
}

export async function deleteDocument(documentId: string): Promise<void> {
  await httpClient.delete(ENDPOINTS.document(documentId));
}
