"use client";

import { TrashIcon } from "@/shared/components";
import type { FilesPanelProps } from "@/features/chat/types";

export function FilesPanel({ documents, onDelete }: FilesPanelProps) {
  if (documents.length === 0) return null;

  return (
    <div className="hidden w-72 shrink-0 p-3 lg:block">
      <div className="rounded-2xl border border-line bg-surface p-3">
        <div className="mb-2 flex items-center justify-between px-1">
          <h2 className="text-sm font-medium text-neutral-100">Files</h2>
          <span className="text-xs text-muted">{documents.length}</span>
        </div>

        <div className="space-y-2">
          {documents.map((document) => (
            <div
              key={document.id}
              className="group flex items-start justify-between gap-2 rounded-xl border border-line bg-raised p-3"
            >
              <div className="min-w-0">
                <p className="truncate text-sm text-neutral-100">{document.name}</p>
                <p className="mt-0.5 text-xs text-muted">
                  Version {document.latestVersion} · {document.status}
                </p>
              </div>
              <button
                onClick={() => {
                  if (confirm("Delete this file and everything we learned from it?")) {
                    onDelete(document.id);
                  }
                }}
                className="shrink-0 rounded-md p-1 text-muted opacity-0 transition hover:bg-surface hover:text-red-400 group-hover:opacity-100"
                aria-label="Delete file"
              >
                <TrashIcon />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
