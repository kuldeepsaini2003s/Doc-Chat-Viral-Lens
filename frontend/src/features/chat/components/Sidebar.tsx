"use client";

import { useConversations } from "@/features/chat/queries/useConversations";
import { useDeleteConversation } from "@/features/chat/mutations/useChatMutations";
import { TrashIcon } from "@/shared/components";
import type { SidebarProps } from "@/features/chat/types";

export function Sidebar({ isOpen, activeId, name, email, onClose, onSelect, onLogout }: SidebarProps) {
  const { data: conversations = [] } = useConversations();
  const remove = useDeleteConversation();

  if (!isOpen) return null;

  function removeConversation(event: React.MouseEvent, id: string) {
    event.stopPropagation();
    if (!confirm("Delete this chat? This cannot be undone.")) return;
    remove.mutate(id);
    if (activeId === id) onSelect(null);
  }

  return (
    <aside className="flex w-72 shrink-0 flex-col border-r border-line bg-panel">
      <div className="flex items-center justify-between p-3">
        <span className="px-1 text-sm font-semibold">DocChat</span>
        <button
          onClick={onClose}
          className="rounded-lg p-1.5 text-muted hover:bg-surface hover:text-neutral-100"
          aria-label="Hide sidebar"
        >
          ✕
        </button>
      </div>

      <div className="px-3 pb-2">
        <button
          onClick={() => onSelect(null)}
          className="flex w-full items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-sm hover:bg-raised"
        >
          + New chat
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-2 py-1">
        {conversations.length === 0 && <p className="px-3 py-2 text-xs text-muted">No chats yet</p>}
        {conversations.map((conversation) => (
          <div
            key={conversation.id}
            onClick={() => onSelect(conversation.id)}
            className={`group flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm ${
              activeId === conversation.id ? "bg-surface" : "hover:bg-surface"
            }`}
          >
            <span className="truncate text-neutral-200">{conversation.title}</span>
            <button
              onClick={(event) => removeConversation(event, conversation.id)}
              className="ml-2 hidden shrink-0 text-muted hover:text-red-400 group-hover:block"
              aria-label="Delete chat"
            >
              <TrashIcon className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      <div className="border-t border-line p-3">
        <div className="mb-2 px-1">
          <p className="truncate text-sm font-medium text-neutral-100">{name}</p>
          <p className="truncate text-xs text-muted">{email}</p>
        </div>
        <button
          onClick={onLogout}
          className="w-full rounded-lg border border-red-500/40 bg-red-500/10 py-2 text-sm font-medium text-red-400 hover:bg-red-500/20"
        >
          Sign out
        </button>
      </div>
    </aside>
  );
}
