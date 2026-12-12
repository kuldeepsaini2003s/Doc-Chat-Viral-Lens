import { useEffect, useState } from "react";
import { readErrorMessage } from "@/shared/lib";
import { useConversation } from "@/features/chat/queries/useConversation";
import { useAsk, useUpload } from "@/features/chat/mutations/useChatMutations";
import { buildMessage } from "@/features/chat/lib/buildMessage";
import type { ChatMessage } from "@/features/chat/schemas/chatSchemas";
import type { UploadState, UseChatOptions } from "@/features/chat/types";

const IDLE_UPLOAD: UploadState = { isUploading: false, percent: 0, justFinished: null };

export function useChat({ conversationId, onConversationCreated }: UseChatOptions) {
  const conversation = useConversation(conversationId);
  const ask = useAsk();
  const upload = useUpload();

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [uploadState, setUploadState] = useState<UploadState>(IDLE_UPLOAD);

  useEffect(() => {
    setMessages(conversation.data?.messages ?? []);
  }, [conversation.data]);

  const documents = conversation.data?.documents ?? [];

  useEffect(() => {
    if (!uploadState.justFinished) return;
    const timer = setTimeout(
      () => setUploadState((state) => ({ ...state, justFinished: null })),
      4000,
    );
    return () => clearTimeout(timer);
  }, [uploadState.justFinished]);


  function attach(file: File) {
    setError(null);
    setUploadState({ isUploading: true, percent: 0, justFinished: null });
    upload.mutate(
      {
        file,
        conversationId: conversationId ?? undefined,
        onProgress: (percent) => setUploadState((state) => ({ ...state, percent })),
      },
      {
        onSuccess: (result) => {
          setUploadState({ isUploading: false, percent: 100, justFinished: result.documentName });
          if (!conversationId) onConversationCreated(result.conversationId);
        },
        onError: (cause) => {
          setUploadState(IDLE_UPLOAD);
          setError(readErrorMessage(cause, "Upload failed"));
        },
      },
    );
  }

  function send(query: string) {
    setError(null);
    const question = buildMessage("user", query);
    setMessages((current) => [...current, question]);

    ask.mutate(
      { query, conversationId: conversationId ?? undefined },
      {
        onSuccess: (result) => {
          const answer = buildMessage("assistant", result.answer, result.citations, result.kind);
          setMessages((current) => [...current, answer]);
          if (!conversationId) onConversationCreated(result.conversationId);
        },
        onError: (cause) => {
          setMessages((current) => current.filter((message) => message.id !== question.id));
          setError(readErrorMessage(cause, "Failed to get an answer"));
        },
      },
    );
  }

  return {
    messages,
    documents,
    isSending: ask.isPending,
    upload: uploadState,
    error,
    attach,
    send,
  };
}
