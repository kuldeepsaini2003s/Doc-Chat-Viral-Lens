import { useQuery } from "@tanstack/react-query";
import { fetchConversation } from "@/features/chat/queries/chatApi";
import { conversationKeys } from "@/features/chat/queries/chatKeys";

export function useConversation(id: string | null) {
  return useQuery({
    queryKey: conversationKeys.one(id),
    queryFn: () => fetchConversation(id as string),
    enabled: Boolean(id),
  });
}
