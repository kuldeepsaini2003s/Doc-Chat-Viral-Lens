"use client";

import { useRef } from "react";
import { UploadIndicator } from "@/features/chat/components/UploadIndicator";
import type { ComposerProps } from "@/features/chat/types";

export function ChatComposer({ value, isSending, upload, onChange, onSubmit, onAttach }: ComposerProps) {
  const fileInput = useRef<HTMLInputElement>(null);
  const messageInput = useRef<HTMLInputElement>(null);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!value.trim() || isSending) return;
    onSubmit();
    messageInput.current?.focus();
  }

  function pickFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) onAttach(file);
    if (fileInput.current) fileInput.current.value = "";
  }

  return (
    <div className="w-full">
      <div className="flex justify-center">
        <UploadIndicator upload={upload} />
      </div>

      <form onSubmit={submit}>
        <div className="flex items-center gap-2 rounded-3xl border border-line bg-surface px-3 py-2 shadow-lg">
          <input ref={fileInput} type="file" accept="application/pdf" hidden onChange={pickFile} />
          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            disabled={upload.isUploading}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted hover:bg-raised hover:text-neutral-100 disabled:opacity-40"
            aria-label="Attach PDF"
          >
            +
          </button>

          <input
            ref={messageInput}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder="Ask your documents"
            className="flex-1 bg-transparent text-sm text-neutral-100 placeholder:text-muted focus:outline-none"
          />

          <button
            type="submit"
            disabled={isSending || !value.trim()}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-panel disabled:opacity-30"
            aria-label="Send"
          >
            ↑
          </button>
        </div>
      </form>
    </div>
  );
}
