import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/core/store";
import { useSession } from "@/features/auth/hooks/useSession";
import { sessionCleared, sessionEstablished } from "@/features/auth/store/authSlice";
import { selectSignedInUser, selectSessionStatus } from "@/features/auth/store/authSlice";

export function useAuth() {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectSignedInUser);
  const status = useAppSelector(selectSessionStatus);
  const { data, isLoading, isError } = useSession();

  useEffect(() => {
    if (data) dispatch(sessionEstablished(data));
    else if (isError) dispatch(sessionCleared());
  }, [data, isError, dispatch]);

  return { user, status, isReady: !isLoading };
}
