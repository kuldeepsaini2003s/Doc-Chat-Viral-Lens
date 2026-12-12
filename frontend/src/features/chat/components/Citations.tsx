"use client";

import { useState } from "react";
import type { CitationsProps } from "@/features/chat/types";

export function Citations({ citations }: CitationsProps) {
  const [isOpen, setIsOpen] = useState(false);
  if (citations.length === 0) return null;

  return (
    <div className="mt-3 border-t border-line pt-2">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-xs font-medium text-muted hover:text-neutral-100"
      >
        {isOpen ? "Hide" : "Show"} {citations.length} source{citations.length > 1 ? "s" : ""}
      </button>

      {isOpen && (
        <ul className="mt-2 space-y-1.5">
          {citations.map((citation, index) => (
            <li
              key={index}
              className="flex items-center justify-between rounded-lg border border-line bg-surface px-3 py-2 text-xs"
            >
              <span className="truncate font-medium text-neutral-100">{citation.documentName}</span>
              <span className="shrink-0 pl-3 text-muted">
                v{citation.version}
                {citation.page != null && ` · page ${citation.page}`}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
