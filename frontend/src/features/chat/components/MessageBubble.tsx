"use client";

import { Citations } from "@/features/chat/components/Citations";
import { GeneralKnowledgeTag } from "@/features/chat/components/GeneralKnowledgeTag";
import type { MessageBubbleProps } from "@/features/chat/types";

export function MessageBubble({ message }: MessageBubbleProps) {
  const isFromUser = message.role === "user";

  if (isFromUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[80%] rounded-3xl bg-raised px-4 py-2.5 text-sm text-neutral-100">
          <p className="whitespace-pre-wrap">{message.content}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="text-sm text-neutral-100">
      <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
      {message.kind === "general" && <GeneralKnowledgeTag />}
      <Citations citations={message.citations} />
    </div>
  );
}
