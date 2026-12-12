"use client";

import { useEffect, useRef, useState } from "react";
import { useChat } from "@/features/chat/hooks/useChat";
import { useDeleteDocument } from "@/features/chat/mutations/useChatMutations";
import { ChatComposer } from "@/features/chat/components/ChatComposer";
import { MessageBubble } from "@/features/chat/components/MessageBubble";
import { FilesPanel } from "@/features/chat/components/FilesPanel";
import type { ChatProps } from "@/features/chat/types";

export function Chat({ conversationId, isSidebarOpen, onToggleSidebar, onConversationCreated }: ChatProps) {
  const { messages, documents, isSending, upload, error, attach, send } = useChat({
    conversationId,
    onConversationCreated,
  });
  const deleteFile = useDeleteDocument(conversationId);
  const [draft, setDraft] = useState("");
  const endMarker = useRef<HTMLDivElement>(null);

  const isEmpty = messages.length === 0;

  useEffect(() => {
    endMarker.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function submit() {
    const query = draft.trim();
    setDraft("");
    send(query);
  }

  const composer = (
    <ChatComposer
      value={draft}
      isSending={isSending}
      upload={upload}
      onChange={setDraft}
      onSubmit={submit}
      onAttach={attach}
    />
  );

  return (
    <div className="flex flex-1">
      <section className="flex flex-1 flex-col">
        <header className="flex items-center gap-3 px-4 py-3">
          <button
            onClick={onToggleSidebar}
            className="rounded-lg p-2 text-muted hover:bg-surface hover:text-neutral-100"
            aria-label={isSidebarOpen ? "Hide chats" : "Show chats"}
          >
            ☰
          </button>
          <span className="text-sm text-muted">DocChat</span>
        </header>

        {isEmpty ? (
          <div className="flex flex-1 flex-col items-center justify-center px-4">
            <h1 className="mb-8 text-2xl font-semibold text-neutral-100 sm:text-3xl">
              What&apos;s on the agenda today?
            </h1>
            <div className="w-full max-w-2xl">{composer}</div>
            {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto">
              <div className="mx-auto max-w-2xl space-y-5 px-4 py-6">
                {messages.map((message) => (
                  <MessageBubble key={message.id} message={message} />
                ))}
                {isSending && <p className="text-sm text-muted">Thinking…</p>}
                <div ref={endMarker} />
              </div>
            </div>

            <div className="px-4 pb-6">
              <div className="mx-auto max-w-2xl">
                {error && <p className="mb-2 text-sm text-red-400">{error}</p>}
                {composer}
              </div>
            </div>
          </>
        )}
      </section>

      <FilesPanel documents={documents} onDelete={(id) => deleteFile.mutate(id)} />
    </div>
  );
}
