"use client";

import { useState } from "react";
import { PasswordInput } from "@/shared/components";
import { useLogin, useRegister } from "@/features/auth/mutations/useAuthMutations";
import { credentialsSchema, registerSchema } from "@/features/auth/schemas/authSchemas";
import type { AuthMode } from "@/features/auth/types";

export function AuthForm() {
  const login = useLogin();
  const register = useRegister();
  const [mode, setMode] = useState<AuthMode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const isBusy = login.isPending || register.isPending;
  const isLogin = mode === "login";

  function onError(cause: unknown) {
    setError(cause instanceof Error ? cause.message : "Something went wrong");
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);

    if (isLogin) {
      const parsed = credentialsSchema.safeParse({ email, password });
      if (!parsed.success) return setError(parsed.error.issues[0]?.message ?? "Invalid input");
      return login.mutate(parsed.data, { onError });
    }

    const parsed = registerSchema.safeParse({ name, email, password });
    if (!parsed.success) return setError(parsed.error.issues[0]?.message ?? "Invalid input");
    register.mutate(parsed.data, { onError });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-panel p-4">
      <form onSubmit={submit} className="w-full max-w-sm space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-semibold">DocChat</h1>
          <p className="mt-1 text-sm text-muted">
            {isLogin ? "Welcome back — sign in to continue" : "Create your account to get started"}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-1 rounded-xl border border-line bg-surface p-1">
          <button
            type="button"
            onClick={() => setMode("login")}
            className={`rounded-lg py-2 text-sm font-medium transition ${
              isLogin ? "bg-neutral-100 text-panel" : "text-muted hover:text-neutral-100"
            }`}
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => setMode("register")}
            className={`rounded-lg py-2 text-sm font-medium transition ${
              !isLogin ? "bg-neutral-100 text-panel" : "text-muted hover:text-neutral-100"
            }`}
          >
            Sign up
          </button>
        </div>

        <div className="space-y-3">
          {!isLogin && (
            <input
              type="text"
              required
              placeholder="Name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm placeholder:text-muted focus:outline-none"
            />
          )}
          <input
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm placeholder:text-muted focus:outline-none"
          />
          <PasswordInput value={password} onChange={setPassword} />
        </div>

        {error && <p className="text-sm text-red-400">{error}</p>}

        <button
          type="submit"
          disabled={isBusy}
          className="w-full rounded-xl bg-neutral-100 py-3 text-sm font-medium text-panel disabled:opacity-40"
        >
          {isBusy ? "Please wait…" : isLogin ? "Sign in" : "Create account"}
        </button>
      </form>
    </div>
  );
}
