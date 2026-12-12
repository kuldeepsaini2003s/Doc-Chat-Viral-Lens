import { useQuery } from "@tanstack/react-query";
import { fetchConversations } from "@/features/chat/queries/chatApi";
import { conversationKeys } from "@/features/chat/queries/chatKeys";

export function useConversations() {
  return useQuery({
    queryKey: conversationKeys.list(),
    queryFn: fetchConversations,
  });
}
