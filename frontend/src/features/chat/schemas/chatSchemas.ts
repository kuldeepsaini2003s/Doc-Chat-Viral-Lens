import { z } from "zod";

export const citationSchema = z.object({
  documentName: z.string(),
  version: z.number(),
  page: z.number().nullable(),
});

export const messageSchema = z.object({
  id: z.string(),
  role: z.enum(["user", "assistant"]),
  content: z.string(),
  citations: z.array(citationSchema),
  kind: z.enum(["canned", "grounded", "general"]).optional(),
  createdAt: z.string(),
});

export const attachedDocumentSchema = z.object({
  id: z.string(),
  name: z.string(),
  latestVersion: z.number(),
  status: z.string(),
});

export const conversationSummarySchema = z.object({
  id: z.string(),
  title: z.string(),
  createdAt: z.string(),
});

export const conversationSchema = z.object({
  id: z.string(),
  title: z.string(),
  messages: z.array(messageSchema),
  documents: z.array(attachedDocumentSchema),
});

export const answerKindSchema = z.enum(["canned", "grounded", "general"]);

export const answerSchema = z.object({
  conversationId: z.string(),
  answer: z.string(),
  citations: z.array(citationSchema),
  kind: answerKindSchema,
});

export const uploadResultSchema = z.object({
  conversationId: z.string(),
  documentName: z.string(),
  version: z.number(),
  chunkCount: z.number(),
});

export type Citation = z.infer<typeof citationSchema>;
export type ChatMessage = z.infer<typeof messageSchema>;
export type AttachedDocument = z.infer<typeof attachedDocumentSchema>;
export type ConversationSummary = z.infer<typeof conversationSummarySchema>;
export type Conversation = z.infer<typeof conversationSchema>;
export type AnswerKind = z.infer<typeof answerKindSchema>;
export type AnswerResult = z.infer<typeof answerSchema>;
export type UploadResult = z.infer<typeof uploadResultSchema>;
