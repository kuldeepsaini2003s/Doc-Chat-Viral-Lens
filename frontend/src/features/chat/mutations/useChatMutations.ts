import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { QueryClient } from "@tanstack/react-query";
import {
  askQuestion,
  deleteConversation,
  deleteDocument,
  uploadDocument,
} from "@/features/chat/queries/chatApi";
import { conversationKeys } from "@/features/chat/queries/chatKeys";
import type { AskInput, UploadInput } from "@/features/chat/types";

function refreshConversation(queryClient: QueryClient, conversationId: string) {
  queryClient.invalidateQueries({ queryKey: conversationKeys.list() });
  queryClient.invalidateQueries({ queryKey: conversationKeys.one(conversationId) });
}

export function useAsk() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ query, conversationId }: AskInput) => askQuestion(query, conversationId),
    onSuccess: (result) => refreshConversation(queryClient, result.conversationId),
  });
}

export function useUpload() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ file, conversationId, onProgress }: UploadInput) =>
      uploadDocument(file, conversationId, onProgress),
    onSuccess: (result) => refreshConversation(queryClient, result.conversationId),
  });
}

export function useDeleteConversation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteConversation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: conversationKeys.list() });
    },
  });
}

export function useDeleteDocument(conversationId: string | null) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteDocument,
    onSuccess: () => {
      if (conversationId) refreshConversation(queryClient, conversationId);
    },
  });
}
