"use client";

import type { ErrorPageProps } from "@/app/types";

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-panel px-4 text-center">
      <div className="space-y-2">
        <h1 className="text-xl font-semibold text-neutral-100">Something went wrong</h1>
        <p className="max-w-sm text-sm text-muted">
          An unexpected error stopped this page from loading. You can try again.
        </p>
      </div>
      <button
        onClick={reset}
        className="rounded-xl bg-neutral-100 px-5 py-2.5 text-sm font-medium text-panel"
      >
        Try again
      </button>
    </div>
  );
}
