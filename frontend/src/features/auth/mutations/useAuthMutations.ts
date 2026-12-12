import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { UseMutationResult } from "@tanstack/react-query";
import { useAppDispatch } from "@/core/store";
import { loginUser, logoutUser, registerUser } from "@/features/auth/queries/authApi";
import { sessionCleared, sessionEstablished } from "@/features/auth/store/authSlice";
import { sessionKeys } from "@/features/auth/hooks/useSession";
import type { Credentials, RegisterInput, SignedInUser } from "@/features/auth/schemas/authSchemas";

type SignIn<Input> = (input: Input) => Promise<SignedInUser>;

function useSignIn<Input>(signIn: SignIn<Input>): UseMutationResult<SignedInUser, unknown, Input> {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutation<SignedInUser, unknown, Input>({
    mutationFn: signIn,
    onSuccess: (user) => {
      dispatch(sessionEstablished(user));
      queryClient.setQueryData(sessionKeys.everything, user);
    },
  });
}

export function useLogin() {
  return useSignIn<Credentials>(loginUser);
}

export function useRegister() {
  return useSignIn<RegisterInput>(registerUser);
}

export function useLogout() {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutation<void, unknown, void>({
    mutationFn: logoutUser,
    onSuccess: () => {
      dispatch(sessionCleared());
      queryClient.clear();
    },
  });
}
