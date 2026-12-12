import { useQuery } from "@tanstack/react-query";
import { createCacheKeys } from "@/shared/lib";
import { fetchSession } from "@/features/auth/queries/authApi";

export const sessionKeys = createCacheKeys("session");

export function useSession() {
  return useQuery({
    queryKey: sessionKeys.everything,
    queryFn: fetchSession,
    retry: false,
    staleTime: Infinity,
  });
}
