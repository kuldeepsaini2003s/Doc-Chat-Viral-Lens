"use client";

import type { ErrorPageProps } from "@/app/types";

export default function GlobalError({ reset }: ErrorPageProps) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center gap-5 bg-neutral-950 px-4 text-center">
        <h1 className="text-xl font-semibold text-neutral-100">Something went wrong</h1>
        <p className="max-w-sm text-sm text-neutral-400">
          The app ran into an unexpected error. Reload to continue.
        </p>
        <button
          onClick={reset}
          className="rounded-xl bg-neutral-100 px-5 py-2.5 text-sm font-medium text-neutral-900"
        >
          Reload
        </button>
      </body>
    </html>
  );
}
